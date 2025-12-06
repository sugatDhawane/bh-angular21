import { Component } from '@angular/core';
import { FormGroup, Validators, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { StepStoreService } from '../../../core/store/step-store.service';
import { Router } from '@angular/router';
import { StepTrackerComponent } from '../step-tracker/step-tracker.component';

@Component({
  selector: 'app-step-three',
  standalone: true,
  imports: [ReactiveFormsModule, StepTrackerComponent],
  templateUrl: './step-three.component.html',
})
export class StepThreeComponent {
    stepThreeForm: FormGroup;

    constructor(
        private fb: FormBuilder, 
        private stepStore: StepStoreService,
        private router: Router
    ) {
        this.stepThreeForm = this.fb.group({
            position: ['', Validators.required]
        });

        this.stepStore.setCurrentStep(3);
        
        if(!this.stepStore.canNavigateTo(3)) {
            this.router.navigate(['/app/step-one']);
        }
    }

    loading = false;
    errorMessage: string | null = null;

    async onContinue(): Promise<void> {
        this.errorMessage = null;

        if (this.stepThreeForm.invalid) {
            this.errorMessage = 'Please fill in all required fields.';
            return;
        }

        this.loading = true;
        try {
            this.stepStore.completeStep(3);
            await this.router.navigate(['/app/complete']);
        } catch(err) {
            this.errorMessage = 'An error occurred while continuing. Please try again.';
        } finally {
            this.loading = false;
        }
    }
}


