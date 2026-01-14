import { Pipe, PipeTransform } from '@angular/core';
import { User } from '../components/users/user.model';

@Pipe({
  name: 'filterUser',
  standalone: true
})
export class FilterUserPipe implements PipeTransform {

  transform(users: User[] | null | undefined, searchText: string): User[] {
    if (!users || !searchText) {
      return users ?? [];
    }

    const search = searchText.toLowerCase().trim();

    return users.filter((user:any) =>
      user.name.toLowerCase().includes(search) ||
      user.username.toLowerCase().includes(search)
    );
  }

}
