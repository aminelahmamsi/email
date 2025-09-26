import { Pipe, PipeTransform } from '@angular/core';
import { Email } from '../email-reader-list/email.model';

@Pipe({ 
  name: 'withbodyFilter'
})
export class WithBodyFilterPipe implements PipeTransform {

  transform(allMails: Email[], withbody: boolean): Email []{
    if (withbody)
      return allMails.filter(email => (email.body != null));
    else 
      return allMails;
  }
}
