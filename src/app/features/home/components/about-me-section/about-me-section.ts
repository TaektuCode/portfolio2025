import { Component, signal } from '@angular/core';
import { Button } from '@app/shared/button/button';
import { TypewriterDirective } from '@app/shared/directives/typewriter.directive';
import { TranslatePipe } from '@ngx-translate/core';
import { AboutMeCode } from './about-me-code/about-me-code';

@Component({
  selector: 'app-about-me-section',
  imports: [TranslatePipe, TypewriterDirective, Button, AboutMeCode],
  templateUrl: './about-me-section.html',
  styleUrl: './about-me-section.css',
})
export class AboutMeSection {
  p1Finished = signal(false);
  p2Finished = signal(false);

  onP1Complete() {
    this.p1Finished.set(true);

    setTimeout(() => {
      this.p2Finished.set(true);
    }, 800);
  }
}
