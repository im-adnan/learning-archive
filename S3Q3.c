#include<stdio.h>
#include<stdlib.h>
struct info
{
char name[30];
int eno;
struct info *next;
 };
struct info *temp,*disp,*head;
void addrecord();
void disrecord();
int main()
{
int ch;
while (1)
  {
    printf("\n 1. To add records\n");
    printf("\n 2. To view the records\n");
    printf("\n 3. To exit\n");
    printf("\n Enter your choice\n");
    scanf("%d",&ch);
     fflush(stdin);
    switch(ch)
    {
          case 1:addrecord();
                 break;
          case 2:disrecord();
                 break;
          case 3: exit(0);
     }
  }
}
void addrecord()
{
   struct info *add;
   char ans='y';
   while (ans=='y')
   {
   add=(struct info*)malloc(sizeof(struct info));
   printf("\n Enter the name:\n");
   gets(add->name);
   fflush(stdin);
   printf("\n Enter the enrollment number:\n");
   scanf("%d",&add->eno);
   fflush(stdin);
     if (head==NULL|| head->eno>=add->eno)
     {
          add->next=head;
          head=add;
    }
      else
      {
            temp=head;
          while (temp->next!=NULL && temp->next->eno < add->eno)
          {
          temp=temp->next;
          }
          add->next=temp->next;
          temp->next=add;
      }
    printf("\n Would you like to enter another name(y\\n): \n");
    ans = getchar();
    fflush(stdin);
    }
 }
void disrecord()
{
   if (head==NULL)
   {
    printf("\n No records to view\n");
    return;
    }
    for (disp=head;disp!=NULL;disp=disp->next)
    {
    printf("\n\n Name   : %s",disp->name);
    printf("\n\n Number : %d",disp->eno);
    }
}
