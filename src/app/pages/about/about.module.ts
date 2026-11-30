import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AboutComponent } from 'src/app/features/about/about.component';
import { AboutRoutingModule } from './about-routing.module';

@NgModule({
  imports: [CommonModule, AboutRoutingModule, AboutComponent],
})
export class AboutModule {}
