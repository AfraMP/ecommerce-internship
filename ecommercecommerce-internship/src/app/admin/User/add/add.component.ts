import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent implements OnInit {

  constructor(private formBuilder: FormBuilder, private adminService: AdminService,
   private router: Router) { }
   token = null; 
   userId = null;
    public selectedFile;
    errorMessage = '';
  public event1;
  imgURL: any = null;
  register_set:Boolean = false;
  message = '';
  addForm: FormGroup;
  ngOnInit(): void {
    this.token = sessionStorage.getItem('token');
    if(this.token != null) {
    this.userId = sessionStorage.getItem('loggedUserId');
    this.addForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
      });
    }
    else {
      this.router.navigate(['adminLogin']);
    }
  }
  user() {
    this.router.navigate(['adminUser']);
  }
  public onFileChange(event) {
    this.selectedFile = event.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    reader.onload = (event2) => {
      this.imgURL = reader.result;
    };
  }
  onUpload() {
    this.register_set = true;
    const uploadData = new FormData();
    uploadData.append("myFile", this.selectedFile, this.selectedFile.name);
    this.adminService.UploadUserImage(uploadData).subscribe(res =>{
      this.message = "Image uploaded";
    },
      err =>console.log(err)
  );
 
  }
  onSubmit(){
    this.adminService.getUserByEmail(this.addForm.value.email).subscribe(data=>{
      if(data != null) {
        this.message = '';
        this.errorMessage = "Account already exists";
      } 
      else {
        this.adminService.getUserByUsername(this.addForm.value.username).subscribe(data=>{
          if(data != null)
            this.errorMessage = "Username already taken";
          else {
            this.adminService.addUser(this.addForm.value).subscribe(data =>{
              this.message = "Account created successfully";
              this.router.navigate(['adminUser']);
            });
          }
    });
    }
  });
}
  logout() {
    sessionStorage.clear();
    this.router.navigate(['adminLogin']);
  }
}
