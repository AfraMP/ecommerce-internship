import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { Admin } from '../../module/admin';

@Component({
  selector: 'app-updateUser',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent implements OnInit {
  
  constructor(private formBuilder: FormBuilder, private adminService: AdminService,
    private router: Router) { }
    token = null;
    userId = null;
    public selectedFile;
    errorMessage = '';
  public event1;
  imgURL: any = null;
  message = '';
  upload_image;
  admin:Admin[];
  addForm: FormGroup;
  ngOnInit(): void {
    this.token = sessionStorage.getItem('token');
    if(this.token != null) {
    this.userId = sessionStorage.getItem('loggedUserId');
    this.addForm = this.formBuilder.group({
      username: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
      });
        this.adminService.getUserById(this.userId).subscribe(data=>{
          console.log(data)
          this.upload_image = data['upload_image'];
          this.addForm.patchValue({
            username: data['username'],
            firstName: data['firstName'],
            lastName: data['lastName'],
            email: data['email']
          });
        });
      }
      else {
        this.router.navigate(['adminLogin']);
      }
  }
  user() {
    this.router.navigate(['adminUser']);
  }
  adduser() {
    this.router.navigate(['adminAddUser']);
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
    const uploadData = new FormData();
    uploadData.append("myFile", this.selectedFile, this.selectedFile.name);
    this.adminService.updateUserImage(this.userId, uploadData).subscribe(res =>{
      this.message = "Image updated";
    }
  );
 
  }
  onSubmit(){
    this.adminService.getUserByEmail(this.addForm.value.email).subscribe(data=>{
      if(data != null && this.userId != data['admin_id']) {
        this.message = '';
        this.errorMessage = "Account already taken";
      } 
      else {
        this.adminService.getUserByUsername(this.addForm.value.username).subscribe(data=>{
          if(data != null && this.userId != data['admin_id'])
            this.errorMessage = "Username already taken";
          else {
            this.adminService.editUserDetails(this.userId, this.addForm.value).subscribe(data =>{
              this.message = "Account updated successfully";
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
