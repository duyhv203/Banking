import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Location } from '@angular/common';
import { ProfileAdminService } from './profile-admin.services';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile-admin',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule, FormsModule],
  templateUrl: './profile-admin.component.html',
  styleUrls: ['./profile-admin.component.css']
})
export class ProfileAdminComponent implements OnInit {
  adminData: any;
  isUploading = false;
  uploadProgress = 0;
  errorMessage = '';

  constructor(
    private location: Location,
    private profileService: ProfileAdminService,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.profileService.getAdminProfile().subscribe({
      next: (data) => {
        this.adminData = data;
        console.log('Admin data:', data); // 🐞 DEBUG
      },
      error: (err) => {
        console.error('Lỗi khi lấy thông tin admin:', err);
      }
    });
  }

  onEdit(): void {
    this.profileService.updateAdminProfile(this.adminData).subscribe({
      next: (res) => {
        sessionStorage.setItem('fullName', this.adminData.fullName);
        sessionStorage.setItem('photoUrl', this.adminData.photoUrl);
        alert('Cập nhật thành công!');

      },
      error: (err) => {
        console.error('Lỗi khi cập nhật:', err);
        alert('Cập nhật thất bại!');
      }
    });
  }


  goBack() {
    history.back();
  }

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
      this.errorMessage = 'Định dạng file không hợp lệ. Chỉ chấp nhận JPG, PNG, GIF';
      return;
    }

    // Kiểm tra kích thước file (5MB)
    if (file.size > 5 * 1024 * 1024) {
      this.errorMessage = 'Kích thước file quá lớn. Tối đa 5MB';
      return;
    }

    this.isUploading = true;
    this.uploadProgress = 0;
    this.errorMessage = '';

    const formData = new FormData();
    formData.append('file', file);

    // Upload file
    this.http.post<any>('https://localhost:7253/api/FileUpload/upload-photo', formData)
      .subscribe({
        next: (response) => {
          this.isUploading = false;
          this.uploadProgress = 100;
          
          // Cập nhật URL ảnh vào adminData
          this.adminData.photoUrl = response.photoUrl;
          
          // Tự động lưu thay đổi
          this.onEdit();
          
          setTimeout(() => {
            this.uploadProgress = 0;
          }, 2000);
        },
        error: (error) => {
          this.isUploading = false;
          this.uploadProgress = 0;
          this.errorMessage = error.error?.message || 'Tải lên thất bại';
        }
      });
  }
}
