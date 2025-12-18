import { Component, EventEmitter, Output } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-photo-upload',
  template: `
    <div class="photo-upload-container">
      <div class="photo-preview" *ngIf="previewUrl">
        <img [src]="previewUrl" alt="Preview" class="preview-image">
        <button type="button" class="btn-remove" (click)="removePhoto()">×</button>
      </div>
      
      <div class="upload-area" *ngIf="!previewUrl">
        <input 
          type="file" 
          #fileInput 
          (change)="onFileSelected($event)" 
          accept="image/*"
          style="display: none;">
        
        <div class="upload-placeholder" (click)="fileInput.click()">
          <i class="upload-icon">📷</i>
          <p>Click to upload photo</p>
          <small>JPG, PNG, GIF (max 5MB)</small>
        </div>
      </div>
      
      <div class="upload-progress" *ngIf="isUploading">
        <div class="progress-bar">
          <div class="progress-fill" [style.width.%]="uploadProgress"></div>
        </div>
        <p>Uploading... {{uploadProgress}}%</p>
      </div>
      
      <div class="upload-error" *ngIf="errorMessage">
        <p class="error-text">{{errorMessage}}</p>
      </div>
    </div>
  `,
  styles: [`
    .photo-upload-container {
      max-width: 200px;
      margin: 0 auto;
    }
    
    .photo-preview {
      position: relative;
      width: 150px;
      height: 150px;
      border-radius: 50%;
      overflow: hidden;
      margin: 0 auto;
      border: 3px solid #ddd;
    }
    
    .preview-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .btn-remove {
      position: absolute;
      top: 5px;
      right: 5px;
      background: #ff4444;
      color: white;
      border: none;
      border-radius: 50%;
      width: 25px;
      height: 25px;
      cursor: pointer;
      font-size: 16px;
      line-height: 1;
    }
    
    .upload-area {
      width: 150px;
      height: 150px;
      border: 2px dashed #ddd;
      border-radius: 50%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: border-color 0.3s;
    }
    
    .upload-area:hover {
      border-color: #007bff;
    }
    
    .upload-placeholder {
      text-align: center;
      color: #666;
    }
    
    .upload-icon {
      font-size: 24px;
      margin-bottom: 8px;
    }
    
    .upload-progress {
      text-align: center;
      margin-top: 10px;
    }
    
    .progress-bar {
      width: 100%;
      height: 4px;
      background: #f0f0f0;
      border-radius: 2px;
      overflow: hidden;
    }
    
    .progress-fill {
      height: 100%;
      background: #007bff;
      transition: width 0.3s;
    }
    
    .upload-error {
      text-align: center;
      margin-top: 10px;
    }
    
    .error-text {
      color: #ff4444;
      font-size: 12px;
    }
  `]
})
export class PhotoUploadComponent {
  @Output() photoUploaded = new EventEmitter<string>();
  @Output() photoRemoved = new EventEmitter<void>();

  previewUrl: string | null = null;
  isUploading = false;
  uploadProgress = 0;
  errorMessage = '';

  constructor(private http: HttpClient) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.uploadFile(file);
    }
  }

  uploadFile(file: File) {
    // Kiểm tra định dạng file
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      this.errorMessage = 'Invalid file format. Only JPG, PNG, GIF are allowed';
      return;
    }

    // Kiểm tra kích thước file (5MB)
    if (file.size > 5 * 1024 * 1024) {
      this.errorMessage = 'File size too large. Maximum 5MB allowed';
      return;
    }

    this.isUploading = true;
    this.uploadProgress = 0;
    this.errorMessage = '';

    const formData = new FormData();
    formData.append('file', file);

    // Tạo preview
    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewUrl = e.target?.result as string;
    };
    reader.readAsDataURL(file);

    // Upload file
    this.http.post<any>('https://localhost:7253/api/FileUpload/upload-photo', formData)
      .subscribe({
        next: (response) => {
          this.isUploading = false;
          this.uploadProgress = 100;
          this.photoUploaded.emit(response.photoUrl);
        },
        error: (error) => {
          this.isUploading = false;
          this.uploadProgress = 0;
          this.errorMessage = error.error?.message || 'Upload failed';
          this.previewUrl = null;
        }
      });
  }

  removePhoto() {
    this.previewUrl = null;
    this.photoRemoved.emit();
  }
}







