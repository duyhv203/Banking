import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DebugService {
  
  logTokenInfo(): void {
    const token = sessionStorage.getItem('token');
    const role = sessionStorage.getItem('role');
    const userId = sessionStorage.getItem('userId');
    
    console.log('=== DEBUG TOKEN INFO ===');
    console.log('Token exists:', !!token);
    console.log('Role:', role);
    console.log('UserId:', userId);
    
    if (token) {
      try {
        const tokenPayload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Date.now() / 1000;
        const isExpired = tokenPayload.exp < currentTime;
        
        console.log('Token payload:', tokenPayload);
        console.log('Token expires at:', new Date(tokenPayload.exp * 1000));
        console.log('Current time:', new Date(currentTime * 1000));
        console.log('Is expired:', isExpired);
        console.log('Time until expiry (minutes):', (tokenPayload.exp - currentTime) / 60);
      } catch (error) {
        console.log('Error parsing token:', error);
      }
    }
    console.log('========================');
  }
  
  clearSession(): void {
    console.log('Clearing session...');
    sessionStorage.clear();
    console.log('Session cleared');
  }
}







