import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CapitalizePipe } from './pipes/capitalize/capitalize-pipe';
import { CancelButton } from './components/buttons/cancel-button/cancel-button';



@NgModule({
  declarations: [
    CapitalizePipe,
    CancelButton
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
