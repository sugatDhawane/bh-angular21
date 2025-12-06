import { Component } from '@angular/core';
import { FormGroup, Validators, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { StepStoreService } from '../../../core/store/step-store.service';
import { Router } from '@angular/router';
import { StepTrackerComponent } from '../step-tracker/step-tracker.component';

@Component({
  selector: 'app-step-one',
  standalone: true,
  imports: [ReactiveFormsModule, StepTrackerComponent],
  templateUrl: './step-one.component.html',
})
export class StepOneComponent {
    stepOneForm: FormGroup;

    constructor(
        private fb: FormBuilder, 
        private stepStore: StepStoreService,
        private router: Router
    ) {

        this.stepStore.setCurrentStep(1);    
        this.stepOneForm = this.fb.group({
            fullName: ['', Validators.required]
        });
    }

    loading = false;
    errorMessage: string | null = null;

    async onContinue(): Promise<void> {
        this.errorMessage = null;

        if (this.stepOneForm.invalid) {
            this.errorMessage = 'Please fill in all required fields.';
            return;
        }

        this.loading = true;
        try {
            this.stepStore.completeStep(1);
            this.stepStore.setCurrentStep(2);
            await this.router.navigate(['/app/step-two']);
        } finally {
            this.loading = false;
        }
    }
}


