import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DebugService } from './core/debug.service';

@Component({
  selector: 'app-test-auth',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px; font-family: Arial;">
      <h2>🔍 Auth Debug Test</h2>
      
      <div style="margin: 20px 0;">
        <h3>Session Storage:</h3>
        <p><strong>Token:</strong> {{ hasToken ? '✅ Có' : '❌ Không có' }}</p>
        <p><strong>Role:</strong> {{ role || 'Không có' }}</p>
        <p><strong>UserId:</strong> {{ userId || 'Không có' }}</p>
      </div>

      <div style="margin: 20px 0;">
        <h3>Token Info:</h3>
        <pre>{{ tokenInfo }}</pre>
      </div>

      <div style="margin: 20px 0;">
        <button (click)="checkToken()" style="padding: 10px; margin: 5px; background: #007bff; color: white; border: none; border-radius: 5px;">
          🔍 Kiểm tra Token
        </button>
        
        <button (click)="clearSession()" style="padding: 10px; margin: 5px; background: #dc3545; color: white; border: none; border-radius: 5px;">
          🗑️ Xóa Session
        </button>
        
        <button (click)="goToLogin()" style="padding: 10px; margin: 5px; background: #28a745; color: white; border: none; border-radius: 5px;">
          🔑 Đi đến Login
        </button>
      </div>

      <div style="margin: 20px 0;">
        <h3>Test Navigation:</h3>
        <button (click)="testAdminRoute()" style="padding: 10px; margin: 5px; background: #6f42c1; color: white; border: none; border-radius: 5px;">
          🏠 Test Admin Home
        </button>
        
        <button (click)="testStaffRoute()" style="padding: 10px; margin: 5px; background: #fd7e14; color: white; border: none; border-radius: 5px;">
          👥 Test Staff Home
        </button>
      </div>
    </div>
  `
})
export class TestAuthComponent {
  hasToken = false;
  role = '';
  userId = '';
  tokenInfo = '';

  constructor(private router: Router, private debugService: DebugService) {
    this.loadSessionInfo();
  }

  loadSessionInfo() {
    this.hasToken = !!sessionStorage.getItem('token');
    this.role = sessionStorage.getItem('role') || '';
    this.userId = sessionStorage.getItem('userId') || '';
  }

  checkToken() {
    this.debugService.logTokenInfo();
    this.loadSessionInfo();
    
    // Hiển thị thông tin token
    const token = sessionStorage.getItem('token');
    if (token) {
      try {
        const tokenPayload = JSON.parse(atob(token.split('.')[1]));
        this.tokenInfo = JSON.stringify(tokenPayload, null, 2);
      } catch (error) {
        this.tokenInfo = 'Lỗi decode token: ' + error;
      }
    } else {
      this.tokenInfo = 'Không có token';
    }
  }

  clearSession() {
    this.debugService.clearSession();
    this.loadSessionInfo();
    this.tokenInfo = '';
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  testAdminRoute() {
    console.log('🧪 Testing admin route...');
    this.router.navigate(['/home-ad']);
  }

  testStaffRoute() {
    console.log('🧪 Testing staff route...');
    this.router.navigate(['/home-staff']);
  }
}







