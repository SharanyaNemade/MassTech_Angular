import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-second',
  imports: [FormsModule],
  templateUrl: './second.html',
  styleUrl: './second.scss',
})
export class Second {
  myimg = 'myimg.gif';
  col = 'red';

  cols = 'color:blue; background:yellow;text-decoration:under';

  sclass = 'c1';

  mclass = 'c1 c2 c3';

  data: any;
  TestFun(mycolor: any) {
    this.data = mycolor;
  }

  tcol: any;



                    // 31/3/2023



  num1: number = 0;
  num2: number = 0;
  choice: string = '+';
  result: number | string = 0;

  calculate() {
    switch (this.choice) {
      case '+':
        this.result = this.num1 + this.num2;
        break;

      case '-':
        this.result = this.num1 - this.num2;
        break;

      case '*':
        this.result = this.num1 * this.num2;
        break;

      case '/':
        if (this.num2 === 0)
        {
          this.result = 'Cannot divide by zero';
        } 
        else 
        {
          this.result = this.num1 / this.num2;
        }
        break;

      default:
        this.result = 'Invalid operation';
    }
  }
}
