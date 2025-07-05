export interface UploadedFile {
    id: number;
    file: File;
    outputFormat: string;
    status: 'pending' | 'processing' | 'completed' | 'failed'
}