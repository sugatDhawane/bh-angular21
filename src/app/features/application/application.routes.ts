import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuthGuard } from "../../core/auth/auth.guard";

const routes: Routes = [
    {
        path: '',
        canActivateChild: [AuthGuard],
        children: [
            {
                path: '', 
                redirectTo: 'step-one', 
                pathMatch: 'full'
            },
            {
                path: 'step-one', 
                loadComponent: () => import('./step-one/step-one.component').then(m => m.StepOneComponent)
            },
            {
                path: 'step-two', 
                loadComponent: () => import('./step-two/step-two.component').then(m => m.StepTwoComponent)},
            {
                path: 'step-three', 
                loadComponent: () => import('./step-three/step-three.component').then(m => m.StepThreeComponent)},
            {
                path: 'complete', 
                loadComponent: () => import('./complete/complete.component').then(m => m.CompleteComponent)}
        ]
    }
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ApplicationRoutesModule {}