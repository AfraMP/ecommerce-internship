import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styleUrls: ['./slider.component.css']
})
export class SliderComponent implements OnInit {
  count = 0;
  img_list = ['echo.jpg', 'led.jpg', 'headphon.png', 'lg.jpg'];
  
  constructor() { }

  ngOnInit(): void {
    function count() {
      if(that.count < that.img_list.length - 1) {
        that.count = that.count + 1; 
      }
      return;
    }
    var that = this;
    setInterval(count, 4000);
  }
  previous() {
    if(this.count != 0)
      this.count--;
    }
  next() {
    if(this.count < this.img_list.length - 1){
      this.count++;
    }
  }
}
