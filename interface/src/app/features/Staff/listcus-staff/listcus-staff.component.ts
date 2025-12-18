import { Component, OnInit } from '@angular/core';
import { ListcusStaffService, CustomerDTO } from './liscus-staff.services';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-listcus-staff',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule, FormsModule],
  templateUrl: './listcus-staff.component.html',
  styleUrls: ['./listcus-staff.component.css']
})
export class ListcusStaffComponent implements OnInit {

  customers: CustomerDTO[] = [];
  showAddForm: boolean = false;
  isUploading = false;
  uploadProgress = 0;
  errorMessage = '';

  newCustomer: any = {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    identityNumber: '',
    dateOfBirth: '',
    cardNumber: '',
    balance: 0,
    photoUrl: '',
    accountNumber: '',
    gender: true,
    createdAt: new Date().toISOString(),
    createdAtAc: new Date().toISOString()
  };

  message: string = '';
  messageType: 'success' | 'error' | '' = '';

  constructor(
    private listcusService: ListcusStaffService,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {
    this.listcusService.getAllCustomers().subscribe({
      next: (data) => {
        this.customers = data;
      },
      error: (err) => {
        console.error('Lỗi khi tải danh sách khách hàng:', err);
      }
    });
  }

  openAddCustomer() {
    this.showAddForm = true;
  }

  closeAddCustomer() {
    this.showAddForm = false;
    this.resetForm();
  }

  submitCustomer() {
    console.log("Đang gửi:", this.newCustomer);

    this.listcusService.addCustomer(this.newCustomer).subscribe({
      next: () => {
        alert('✅ Thêm khách hàng thành công!');
        this.closeAddCustomer();
        this.loadCustomers();
      },
      error: (err) => {
        console.error('❌ Lỗi khi thêm khách hàng:', err);
        alert('❌ Thêm khách hàng thất bại!');
      }
    });
  }


  resetForm() {
    this.newCustomer = {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      identityNumber: '',
      dateOfBirth: '',
      cardNumber: '',
      balance: 0,
      photoUrl: '',
      accountNumber: '',
      gender: true,
      createdAt: new Date().toISOString(),
      createdAtAc: new Date().toISOString()
    };
    this.isUploading = false;
    this.uploadProgress = 0;
    this.errorMessage = '';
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
          this.newCustomer.photoUrl = response.photoUrl;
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

  goBack() {
    history.back();
  }





}
