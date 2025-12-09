import { useState } from 'react';
import { Button, TextField, Typography, Box, Stack } from '@mui/material';
import {
  objectToBase64,
  useGlobal,
  Resource,
  dismissToast,
  showError,
  showLoading,
  showSuccess,
  usePublish,
} from 'qapp-core';
import { ResourceMetadata, ResourceVideo } from '../interfaces';
import { ENTITY_ROOT, ENTITY_VIDEOS } from '../constants';

function Publish() {
  const { identifierOperations, auth, lists } = useGlobal();
  const { publishMultipleResources } = usePublish();
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      setVideoFile(file);
    } else {
      alert('Please select a valid video file');
    }
  };

  const getFormData = () => {
    return {
      videoFile,
      title,
      description,
    };
  };

  // Publish the video file and the metadata
  // each publish needs: a service, an identifier, and a name

  const handleSubmit = async () => {
    let loadId;
    try {
      if (!auth?.name) throw new Error('User not authenticated');

      const cachedResourcesForList: Resource[] = [];
      const formData = getFormData();

      const { videoFile, title, description } = formData;

      if (!videoFile) throw new Error('Video file not selected');
      if (!title.trim()) throw new Error('Title is required');
      if (!description.trim()) throw new Error('Description is required');

      // Two publishes
      // 1 - Video file
      // 2 - Metadata - title, description, location

      // Identifers are unique for each video. They allow us to later query for the video.

      // buildIdentifier allows us to build a unique identifier for the video.
      const identifier = await identifierOperations.buildIdentifier(
        ENTITY_VIDEOS,
        ENTITY_ROOT
      );

      // Required fields to publish a video file: identifier, service, file, name
      // Create video resource to be published
      const videoToBePublished: ResourceVideo = {
        identifier,
        service: 'VIDEO',
        name: auth.name,
        file: videoFile,
      };

      // metadata publish data. location is the video resource
      // It's this resource that will first be used to display the video title and description in the list.
      const metadata = {
        title,
        description,
        location: {
          service: 'VIDEO',
          identifier,
          name: auth.name,
        },
      };

      // Put this object in base64 format so it can be published as a resource.
      const metadataBase64 = await objectToBase64(metadata);

      // Create metadata resource to be published
      const metadataToBePublished: ResourceMetadata = {
        identifier,
        service: 'METADATA',
        name: auth.name,
        base64: metadataBase64,
      };

      loadId = showLoading('Publishing...');

      // Publish resources- metadata json
      await publishMultipleResources([
        videoToBePublished,
        metadataToBePublished,
      ]);

      // cache the publishes for instant display in list
      cachedResourcesForList.push({
        qortalMetadata: {
          identifier,
          name: auth.name,
          service: 'METADATA',
          size: 1000,
          created: Date.now(),
        },
        data: metadata,
      });
      lists.addNewResources('VIDEOS', cachedResourcesForList);

      showSuccess('Video published successfully');
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Unable to publish');
      console.error('Error submitting video:', error);
    } finally {
      if (loadId) {
        dismissToast(loadId);
      }
    }
  };

  return (
    <Box sx={{ maxWidth: 600, margin: '0 auto', padding: 3 }}>
      <Typography variant="h4" gutterBottom>
        Publish
      </Typography>

      <Stack spacing={3}>
        <div>
          <Typography variant="body1" gutterBottom>
            Select Video File
          </Typography>
          <input
            accept="video/*"
            style={{ display: 'none' }}
            id="video-file-input"
            type="file"
            onChange={handleFileChange}
          />
          <label htmlFor="video-file-input">
            <Button variant="outlined" component="span">
              Choose Video File
            </Button>
          </label>
          {videoFile && (
            <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
              Selected: {videoFile.name}
            </Typography>
          )}
        </div>

        <TextField
          label="Title"
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          variant="outlined"
        />

        <TextField
          label="Description"
          fullWidth
          multiline
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          variant="outlined"
        />

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!videoFile || !title.trim()}
        >
          Submit
        </Button>
      </Stack>
    </Box>
  );
}

export default Publish;
