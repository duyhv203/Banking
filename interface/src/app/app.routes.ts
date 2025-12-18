import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { HomeAdComponent } from './features/Admin/home-ad/home-ad.component';
import { HomeStaffComponent } from './features/Staff/home-staff/home-staff.component';
import { ProfileAdminComponent } from './features/Admin/profile-admin/profile-admin.component';
import { ProfileStaffComponent } from './features/Staff/profile-staff/profile-staff.component';
import { ConfirmStaffComponent } from './features/Admin/confirm-staff/confirm-staff.component';
import { ListcusStaffComponent } from './features/Staff/listcus-staff/listcus-staff.component';
import { ListcusAdminComponent } from './features/Admin/liscus-ad/liscus-ad.component';
import { TransactionInternalComponent } from './features/Staff/transaction-internal/transaction-internal.component';
import { TransactionExternalComponent } from './features/Staff/transaction-external/transaction-external.component';
import { DepositComponent } from './features/Staff/deposit/deposit.component';
import { WithdrawComponent } from './features/Staff/withdraw/withdraw.component';
import { SavingbookComponent } from './features/Staff/savingbook/savingbook.component';
import { ViewsavingComponent } from './features/Staff/viewsaving/viewsaving.component';
import { MaturedSavingsComponent } from './features/Staff/matured-savings/matured-savings.component';
import { SavingViewsComponent } from './features/Admin/saving-views/saving-views.component';
import { MaturedCusAdminComponent } from './features/Admin/matured-cus-admin/matured-cus-admin.component';
import { AuthGuard } from './core/auth.guard';
import { TestAuthComponent } from './test-auth.component';
export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'test-auth', component: TestAuthComponent },
    
    // Admin routes - protected by AuthGuard
    { path: 'home-ad', component: HomeAdComponent, canActivate: [AuthGuard] },
    { path: 'profile-admin', component: ProfileAdminComponent, canActivate: [AuthGuard] },
    { path: 'confirm-staff', component: ConfirmStaffComponent, canActivate: [AuthGuard] },
    { path: 'listcus-ad', component: ListcusAdminComponent, canActivate: [AuthGuard] },
    // { path: 'saving-views', component: SavingViewsComponent, canActivate: [AuthGuard] },
    { path: 'matured-cus-admin', component: MaturedCusAdminComponent, canActivate: [AuthGuard] },
    
    // Staff routes - protected by AuthGuard
    { path: 'home-staff', component: HomeStaffComponent, canActivate: [AuthGuard] },
    { path: 'profile-staff', component: ProfileStaffComponent, canActivate: [AuthGuard] },
    { path: 'listcus-staff', component: ListcusStaffComponent, canActivate: [AuthGuard] },
    { path: 'transaction-internal', component: TransactionInternalComponent, canActivate: [AuthGuard] },
    { path: 'transaction-external', component: TransactionExternalComponent, canActivate: [AuthGuard] },
    { path: 'deposit', component: DepositComponent, canActivate: [AuthGuard] },
    { path: 'withdraw', component: WithdrawComponent, canActivate: [AuthGuard] },
    { path: 'savingbook', component: SavingbookComponent, canActivate: [AuthGuard] },
    { path: 'viewsaving', component: ViewsavingComponent, canActivate: [AuthGuard] },
    { path: 'matured-savings', component: MaturedSavingsComponent, canActivate: [AuthGuard] }
];
