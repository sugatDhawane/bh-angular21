import { Component } from "@angular/core";
import { StepTrackerComponent } from "../step-tracker/step-tracker.component";

@Component({
    selector: 'app-complete',
    standalone: true,
    imports: [StepTrackerComponent],
   templateUrl: './complete.component.html'
})
export class CompleteComponent {}