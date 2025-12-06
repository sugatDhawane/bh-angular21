import { Component } from "@angular/core";
import { StepStoreService } from "../../../core/store/step-store.service";
import { CommonModule } from "@angular/common";
import { AuthService } from "../../../core/auth/auth.service";

@Component({
    selector: 'app-step-tracker',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './step-tracker.component.html'
})
export class StepTrackerComponent {
    constructor(
        private stepStore: StepStoreService,
        private authService: AuthService
    ) {}

    get statuses() {
        return this.stepStore.statuses();   
    }

    onClick() {
        this.authService.logout();
    }
}