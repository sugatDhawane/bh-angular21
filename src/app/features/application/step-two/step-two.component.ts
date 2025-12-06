import { Component } from '@angular/core';
import { FormGroup, Validators, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { StepStoreService } from '../../../core/store/step-store.service';
import { Router } from '@angular/router';
import { StepTrackerComponent } from '../step-tracker/step-tracker.component';

@Component({
  selector: 'app-step-two',
  standalone: true,
  imports: [ReactiveFormsModule, StepTrackerComponent],
  templateUrl: './step-two.component.html',
})
export class StepTwoComponent {
    stepTwoForm: FormGroup;

    constructor(
        private fb: FormBuilder, 
        private stepStore: StepStoreService,
        private router: Router
    ) {
        this.stepStore.setCurrentStep(2);

        this.stepTwoForm = this.fb.group({
            address: ['', Validators.required]
        });
        
        if(!this.stepStore.canNavigateTo(2)) {
            this.router.navigate(['/app/step-one']);
        }
    }

    loading = false;
    errorMessage: string | null = null;

    async onContinue(): Promise<void> {
        this.errorMessage = null;

        if (this.stepTwoForm.invalid) {
            this.errorMessage = 'Please fill in all required fields.';
            return;
        }

        this.loading = true;
        try {
            this.stepStore.completeStep(2);
            this.stepStore.setCurrentStep(3);
            await this.router.navigate(['/app/step-three']);
        } catch(err) {
            this.errorMessage = 'An error occurred while continuing. Please try again.';
        } finally {
            this.loading = false;
        }
    }
}


