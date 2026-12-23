import {
  CompleteMediaUploadRequestPartsItem,
  completeMediaUploadRequestPartsItem,
} from '../../types/CompleteMediaUploadRequestPartsItem';
import { CompleteMediaUploadRequestParts } from '../../../../types/CompleteMediaUploadRequestParts';

export interface CompleteMediaUploadRequest {
  mediaId: string;
  parts?: CompleteMediaUploadRequestPartsItem[];
  sha256?: string;
}

export namespace CompleteMediaUploadRequest {
  export type Parts = CompleteMediaUploadRequestParts;
  export namespace Parts {
    export type Item = CompleteMediaUploadRequestPartsItem;
  }
}
