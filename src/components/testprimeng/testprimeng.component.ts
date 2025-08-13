import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputMaskModule } from 'primeng/inputmask';
import { MessageModule } from 'primeng/message';
import { DropdownModule } from 'primeng/dropdown';
import { TooltipModule } from 'primeng/tooltip';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { ButtonModule } from 'primeng/button';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { SelectModule } from 'primeng/select';

interface PlateType {
  name: string;
  code: string;
  placeholder: string;
  letterOptions: { label: string; value: string }[];
}

@Component({
  selector: 'app-testprimeng',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputMaskModule,
    MessageModule,
    DropdownModule,
    TooltipModule,
    InputGroupModule,
    InputGroupAddonModule,
    ButtonModule,
    SelectModule
  ],
  templateUrl: './testprimeng.component.html',
  styleUrls: ['./testprimeng.component.css'],
  animations: [
    trigger('errorAnimation', [
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      state('hidden', style({ opacity: 0, transform: 'translateY(-10px)' })),
      transition('visible <=> hidden', animate('300ms ease-in-out'))
    ])
  ]
})
export class TestprimengComponent {
  firstDigits = signal<string>('');
  selectedLetter = signal<string | undefined>(undefined);
  middleDigits = signal<string>('');
  cityCode = signal<string>('');
  errorMessage = signal<string | undefined>(undefined);

  finalPlate = computed(() => {
    const first = this.firstDigits();
    const letter = this.selectedLetter();
    const middle = this.middleDigits();
    const city = this.cityCode();
    if (first && letter && middle && city) {
      return `${first}${letter}${middle} ${city}`;
    }
    return undefined;
  });

  allowedPersianLetters = [
    'الف', 'ب', 'پ', 'ت', 'ث', 'ج', 'چ', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'ژ', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ق', 'ک', 'گ', 'ل', 'م', 'ن', 'و', 'ه', 'ی'
  ];

  plateType: PlateType = {
    name: 'پلاک شخصی',
    code: 'personal',
    placeholder: '۱۲ الف ۳۴۵ ۶۷',
    letterOptions: this.allowedPersianLetters.map(letter => ({ label: letter, value: letter }))
  };

  normalizeDigits(input: string): string {
    const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return input.replace(/[۰-۹]/g, (d) => String(persianDigits.indexOf(d)));
  }

  validateInput(event: any, field: string) {
    let input = event.target.value || '';
    if (field === 'firstDigits') {
      input = input.replace(/[^0-9۰-۹]/g, '');
      if (input.length > 2) input = input.slice(0, 2);
      this.firstDigits.set(input);
    } else if (field === 'middleDigits') {
      input = input.replace(/[^0-9۰-۹]/g, '');
      if (input.length > 3) input = input.slice(0, 3);
      this.middleDigits.set(input);
    } else if (field === 'cityCode') {
      input = input.replace(/[^0-9۰-۹]/g, '');
      if (input.length > 2) input = input.slice(0, 2);
      this.cityCode.set(input);
    }
    console.log(`${field} فعلی:`, input);
  }

  onLetterChange(event: any) {
    this.selectedLetter.set(event.value);
  }

  onSubmit() {
    console.log('شروع اعتبارسنجی');
    console.log('دو رقم اول:', this.firstDigits());
    console.log('حرف انتخاب‌شده:', this.selectedLetter());
    console.log('سه رقم وسط:', this.middleDigits());
    console.log('کد شهر:', this.cityCode());

    if (!this.selectedLetter()) {
      this.errorMessage.set('لطفاً حرف پلاک را انتخاب کنید.');
      setTimeout(() => this.errorMessage.set(undefined), 3000);
      return;
    }

    const normalizedFirst = this.normalizeDigits(this.firstDigits());
    const normalizedMiddle = this.normalizeDigits(this.middleDigits());
    const normalizedCity = this.normalizeDigits(this.cityCode());

    if (normalizedFirst.length !== 2 || !/^[0-9]{2}$/.test(normalizedFirst)) {
      this.errorMessage.set('دو رقم اول باید دقیقاً ۲ رقم باشد.');
      setTimeout(() => this.errorMessage.set(undefined), 3000);
      return;
    }

    if (normalizedMiddle.length !== 3 || !/^[0-9]{3}$/.test(normalizedMiddle)) {
      this.errorMessage.set('سه رقم وسط باید دقیقاً ۳ رقم باشد.');
      setTimeout(() => this.errorMessage.set(undefined), 3000);
      return;
    }

    if (normalizedCity.length !== 2 || !/^[0-9]{2}$/.test(normalizedCity)) {
      this.errorMessage.set('کد شهر باید دقیقاً ۲ رقم باشد.');
      setTimeout(() => this.errorMessage.set(undefined), 3000);
      return;
    }

    const fullInput = `${normalizedFirst}${this.selectedLetter()}${normalizedMiddle} ${normalizedCity}`;
    const regex = /^[0-9]{2}[ابپتثجچحخدذرزژسشصضطظعغقکگلمنوهی][0-9]{3}\s[0-9]{2}$/;
    if (regex.test(fullInput)) {
      this.errorMessage.set(undefined);
    } else {
      this.errorMessage.set('لطفاً پلاک را طبق فرمت ۱۲ الف ۳۴۵ ۶۷ وارد کنید.');
      setTimeout(() => this.errorMessage.set(undefined), 3000);
    }
  }
}