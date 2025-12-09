import { QortalSearchParams, Resource, ResourceListDisplay } from 'qapp-core';
import { useCallback, useMemo } from 'react';
import { Video } from './Video';
import { ENTITY_ROOT, ENTITY_VIDEOS } from '../constants';

function List() {
  const search = useMemo((): QortalSearchParams => {
    return {
      service: 'METADATA',
      limit: 20,
      reverse: true,
      identifier: '',
    };
  }, []);

  // This is a callback function that will return inside of rawData the video metadata ( title, description, location )
  const listItem = useCallback((rawData: Resource) => {
    return <Video data={rawData.data} />;
  }, []);

  return (
    <ResourceListDisplay
      styles={{
        gap: 20,
      }}
      retryAttempts={3}
      listName={'VIDEOS'}
      direction="VERTICAL"
      disableVirtualization
      disablePagination
      returnType="JSON"
      entityParams={{
        entityType: ENTITY_VIDEOS,
        parentId: ENTITY_ROOT,
      }}
      search={search}
      listItem={listItem}
    />
  );
}

export default List;
