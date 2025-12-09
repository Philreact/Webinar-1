import { VideoPlayer } from 'qapp-core';
import { useRef } from 'react';
import { Box } from '@mui/material';
import { VideoMetadata } from '../interfaces';

export const Video = ({ data }: { data: VideoMetadata }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  return (
    <Box sx={{width: '100%'}}>
      <h1>{data.title}</h1>
      <p>{data.description}</p>
      <Box sx={{ width: '100%', height: '500px' }}>
        {/* Component from the qapp-core library that will automatically fetch the video file and display it in a video player */}
        <VideoPlayer
          videoRef={videoRef}
          // Required fields to display a video: name, service, identifier- which was stored in the metadata resource
          qortalVideoResource={{
            name: data.location.name,
            service: data.location.service,
            identifier: data.location.identifier,
          }}
        />{' '}
      </Box>
    </Box>
  );
};
