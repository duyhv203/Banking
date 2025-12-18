import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  constructor(private http: HttpClient, private router: Router) {}

  // Kiểm tra token có hợp lệ không
  isTokenValid(): boolean {
    const token = sessionStorage.getItem('token');
    if (!token) return false;

    try {
      const tokenPayload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      
      // Token còn hạn trong 5 phút tới
      return tokenPayload.exp > (currentTime + 300);
    } catch (error) {
      return false;
    }
  }

  // Lấy token từ sessionStorage
  getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  // Lấy role từ sessionStorage
  getRole(): string | null {
    return sessionStorage.getItem('role');
  }

  // Kiểm tra và refresh token nếu cần
  checkAndRefreshToken(): Promise<boolean> {
    return new Promise((resolve) => {
      if (this.isTokenValid()) {
        resolve(true);
        return;
      }

      // Token sắp hết hạn hoặc đã hết hạn
      const token = this.getToken();
      if (!token) {
        this.logout();
        resolve(false);
        return;
      }

      // Thử gọi API để kiểm tra token
      const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
      this.http.get('https://localhost:7253/api/ProfileAdmin/admin', { headers })
        .subscribe({
          next: () => {
            resolve(true);
          },
          error: (error) => {
            console.log('Token invalid, logging out:', error);
            this.logout();
            resolve(false);
          }
        });
    });
  }

  // Logout và xóa session
  logout(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }

  // Thêm token vào headers
  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({ 
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }
}







