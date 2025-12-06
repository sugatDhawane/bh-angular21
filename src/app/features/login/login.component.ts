import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { AuthService } from "../../core/auth/auth.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-login',
  standalone: true,
    imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
    
    loginForm: FormGroup;
    errorMessage: string | null = null;
    loading = false;

    constructor(
        private authService: AuthService,
        private router: Router,
        private fb: FormBuilder,
        private cdr: ChangeDetectorRef
    ) {
        this.loginForm = this.fb.group({
            userName: ['', [Validators.required]],
            password: ['', [Validators.required]]
        });
    }

    ngOnInit() {
        if(this.authService.isAuthenticated()) {
            this.router.navigate(['/app/step-one']);
        }
    }

    async onSubmit(): Promise<void> {
        this.errorMessage = null;

        if(this.loginForm.invalid) {
            this.errorMessage = 'Please fill in all required fields.';
            return;
        }
        const { userName, password } = this.loginForm.value;
        this.loading = true;
        try {
            const success = await this.authService.login(userName, password);
            if(success) {
                this.errorMessage = null;
                await this.router.navigate(['/app/step-one']);
            } else {
                this.loading = false;
                this.errorMessage = "Invalid Username or Password";
                this.cdr.detectChanges();
                return;
            }
        } catch (error) {
            this.loading = false;
            return;
        }
        this.loading = false;
    }
}