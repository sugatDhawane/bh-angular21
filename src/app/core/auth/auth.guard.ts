import { Injectable } from "@angular/core";
import { AuthService } from "./auth.service";
import { Router, UrlTree } from "@angular/router";

@Injectable({
    providedIn: 'root'
})
export class AuthGuard {
    constructor(private authService: AuthService, private router: Router) {}

    private checkAuth(): boolean | UrlTree {
        const isAuthenticated = this.authService.isAuthenticated();
        
        if(isAuthenticated) return true;
        
        return this.router.parseUrl('/login');
    }

    canActivate(): boolean | UrlTree {
        return this.checkAuth();
    }

    canActivateChild(): boolean | UrlTree {
        return this.checkAuth();
    }   
}