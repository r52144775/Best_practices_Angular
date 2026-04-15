import { Component , OnInit } from '@angular/core';
import { TodoManagementService } from '../../services/todo-management-service';
import { Todo } from '../../models/todo';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AccountManagement } from '../../services/account-management';

@Component({
  selector: 'app-todolist',
  imports: [FormsModule,CommonModule],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})
export class Todolist  implements OnInit {
  constructor(public todoManagementService: TodoManagementService , public accountManagement : AccountManagement) {}


  tachContennt: string = '';
  list: Todo[] = [];
  editId: string | null = null;
  editContent: string = '';
  ngOnInit(): void {
    this.todoManagementService.getTodos().subscribe((todos) => {
      this.list = todos;
    });
  }

  add() {
    if (this.tachContennt.trim()) {
      this.todoManagementService.addTodo({
        id: null,
        content: this.tachContennt,
      });
      this.tachContennt = '';
    }
  }

  delete(item: any) {
    this.list = this.list.filter((i) => i.id !== item.id);
    this.todoManagementService.deleteTodo(item.id!);
  }

  update(item: any) {
    this.todoManagementService.updateTodo(item.id!, {
      content: item.content,
    });
  }

  startEdit(item: any) {
    this.editId = item.id;
    this.editContent = item.content;
  }

  saveEdit(item: any) {
    if (this.editContent.trim()) {
      this.todoManagementService.updateTodo(item.id!, {
        content: this.editContent,
      });
      this.editId = null;
    }
  }

  cancelEdit() {
    this.editId = null;
  }
  logout(){
    this.accountManagement.logout().then((userCredentials)=>{

      const user = userCredentials;
      console.log(user)

    }).catch((error)=>{
      const errorMessage =error.message;
      console.log(errorMessage)
    })

  }
}
