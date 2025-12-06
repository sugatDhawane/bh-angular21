import { Injectable, signal, WritableSignal } from "@angular/core";

export type StepStatus = 'Incomplete' | 'Completed' | 'Current';
export type StepIndex = 1 | 2 | 3;

@Injectable({
    providedIn: 'root'
})
export class StepStoreService {
    private _currentStep: WritableSignal<number> = signal<number>(1);
    private _completed: WritableSignal<Set<number>> = signal<Set<number>>(new Set());
  
    setCurrentStep(step: StepIndex): void { 
        this._currentStep.set(step);
    }

    completeStep(step: StepIndex): void {
        const copy = new Set(this._completed());
        copy.add(step);
        this._completed.set(copy);
    }

    canNavigateTo(step: StepIndex): boolean {
        if (step === 1) return true;
        return this._completed().has(step - 1);
    }

    statuses(): StepStatus[] {
        const current = this._currentStep();
        const completed = this._completed();

        return [1, 2, 3].map((s) => (completed.has(s) ? 'Complete' : s === current ? 'Current' : 'Incomplete')) as StepStatus[];
    }
}