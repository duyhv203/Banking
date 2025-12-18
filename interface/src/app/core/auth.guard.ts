import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { TokenService } from './token.service';
import { DebugService } from './debug.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router, 
    private tokenService: TokenService,
    private debugService: DebugService
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    console.log('🔒 AuthGuard: Checking access to', state.url);
    
    const token = this.tokenService.getToken();
    const role = this.tokenService.getRole();

    console.log('🔒 Token exists:', !!token);
    console.log('🔒 Role:', role);
    console.log('🔒 URL:', state.url);

    if (!token) {
      console.log('❌ No token found, redirecting to login');
      this.router.navigate(['/login']);
      return false;
    }

    // Kiểm tra token có hợp lệ không
    if (!this.tokenService.isTokenValid()) {
      console.log('❌ Token invalid or expired, redirecting to login');
      this.debugService.logTokenInfo();
      this.tokenService.logout();
      return false;
    }

    console.log('✅ Token is valid');

    // Kiểm tra role cho các route admin
    if (state.url.includes('/home-ad') || 
        state.url.includes('/profile-admin') || 
        state.url.includes('/confirm-staff') ||
        state.url.includes('/listcus-ad') ||
        state.url.includes('/matured-cus-admin') ||
        state.url.includes('/saving-views')) {
      console.log('🔒 Checking admin access for:', state.url);
      if (role !== '1' && role !== '1') {
        console.log('❌ Admin access required, but role is:', role);
        this.router.navigate(['/login']);
        return false;
      }
      console.log('✅ Admin access granted');
    }

    // Kiểm tra role cho các route staff
    if (state.url.includes('/home-staff') || 
        state.url.includes('/profile-staff') || 
        state.url.includes('/listcus-staff') ||
        state.url.includes('/transaction-internal') ||
        state.url.includes('/transaction-external') ||
        state.url.includes('/deposit') ||
        state.url.includes('/withdraw') ||
        state.url.includes('/savingbook') ||
        state.url.includes('/viewsaving') ||
        state.url.includes('/matured-savings')) {
      console.log('🔒 Checking staff access for:', state.url);
      if (role !== '0' && role !== '0') {
        console.log('❌ Staff access required, but role is:', role);
        this.router.navigate(['/login']);
        return false;
      }
      console.log('✅ Staff access granted');
    }

    console.log('✅ AuthGuard: Access granted to', state.url);
    return true;
  }
}
