import { computed, Injectable, Signal, signal, WritableSignal } from "@angular/core";

export interface AuthUser {
    userName: string,
    displayName: string
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private _user: WritableSignal<AuthUser | null> = signal<AuthUser | null>(null); 
    private readonly SESSION_KEY = 'bright-horizons.username';

    public readonly isAuthenticated: Signal<boolean> = computed(() => !!this._user());
    
    // dummy credentials for local authentication
    private readonly credentials = [
        { username: 'david', password: 'David$123', displayName: 'David E' }, 
        { username: 'mark', password: 'Mark$123', displayName: 'Mark N' }, 
        { username: 'bill', password: 'Bill$123', displayName: 'Bill C' }
    ]

    constructor() {
        this.checkSession();
    }

    login(userName: string, password: string): Promise<boolean> {
        return new Promise((resolve) => {
            // emitate async behavior using setTimeout
            setTimeout(() => {
                const matched = this.credentials.find((c) => c.username === userName && c.password === password);

                if(matched) {
                    const user: AuthUser = {
                        userName: matched.username,
                        displayName: matched.displayName
                    }

                    this._user.set(user);

                    sessionStorage.setItem(this.SESSION_KEY, matched.username);

                    resolve(true);
                } else {
                    this._user.set(null);
                    sessionStorage.removeItem(this.SESSION_KEY);
                    resolve(false);
                }
            }, 250);
        });
    }

    logout(): void {
        this._user.set(null);
        sessionStorage.removeItem(this.SESSION_KEY);
        window.location.reload();
    }

    checkSession(): void {
        const username = sessionStorage.getItem(this.SESSION_KEY);
        if(username) {
            const matched = this.credentials.find((c) => c.username === username);
            if(matched) {
                this._user.set({
                    userName: matched.username,
                    displayName: matched.displayName
                });
                return;
            }
        }
        this._user.set(null);
    }
}