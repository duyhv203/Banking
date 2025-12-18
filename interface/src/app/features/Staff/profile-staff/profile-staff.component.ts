import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Location } from '@angular/common';
import { ProfileStaffService } from './profile-staff.services';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-profile-staff',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule, FormsModule],
  templateUrl: './profile-staff.component.html',
  styleUrls: ['./profile-staff.component.css']
})
export class ProfileStaffComponent implements OnInit {
  staffData: any;
  isUploading = false;
  uploadProgress = 0;
  errorMessage = '';

  constructor(
    private location: Location,
    private profileService: ProfileStaffService,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.profileService.getStaffProfile().subscribe({
      next: (data) => {
        this.staffData = data;
        console.log('Staff data:', data);
      },
      error: (err) => {
        console.error('Lỗi khi lấy thông tin staff:', err);
      }
    });
  }

  onEdit(): void {
    this.profileService.updateStaffProfile(this.staffData).subscribe({
      next: (res) => {
        sessionStorage.setItem('fullName', this.staffData.fullName);
        sessionStorage.setItem('photoUrl', this.staffData.photoUrl);
        alert('Cập nhật thành công!');
      },
      error: (err) => {
        console.error('Lỗi khi cập nhật:', err);
        alert('Cập nhật thất bại!');
      }
    })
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
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      this.errorMessage = 'Định dạng file không hợp lệ. Chỉ chấp nhận JPG, PNG, GIF';
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB
      this.errorMessage = 'Kích thước file quá lớn. Tối đa 5MB';
      return;
    }

    this.isUploading = true;
    this.uploadProgress = 0;
    this.errorMessage = '';

    const formData = new FormData();
    formData.append('file', file);

    this.http.post<any>('https://localhost:7253/api/FileUpload/upload-photo', formData)
      .subscribe({
        next: (response) => {
          this.isUploading = false;
          this.uploadProgress = 100;
          this.staffData.photoUrl = response.photoUrl;
          this.onEdit(); // Automatically save changes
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
