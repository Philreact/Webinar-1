import { Service } from 'qapp-core';

export interface ResourceMetadata {
  service: Service;
  identifier: string;
  base64: string;
  name: string;
}

export interface ResourceVideo {
  service: Service;
  identifier: string;
  file: File;
  name: string;
}

export interface VideoMetadata {
  title: string;
  description: string;
  location: {
    service: Service;
    identifier: string;
    name: string;
  };
}
