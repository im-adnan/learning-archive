#include<stdio.h>
struct student
{
int roll;
char name[50];
int result[4][9];
};
struct student st[20];
int i, j, pos=-1;
void insertresult();
void display();
void main()
{
int choice;
while(1)
{
printf("\n Press 1 for insert result");
printf("\n Press 2 for display result");
printf("\n Press 3 for exit");
printf("\n Enter your choice... ");
scanf("%d",&choice);
switch(choice)
{
case 1:
insertresult();
break;
case 2:
display();
break;
case 3:
exit(0);
default:
printf("\n Wrong Input");
}
}
}
void insertresult()
{
pos++;
printf("\n Enter the student roll number... ");
scanf("%d",&st[pos].roll);
printf("\n Enter the student name... ");
fflush(stdin);
gets(st[pos].name);
for(i=0;i<4;i++)
{
printf("\n Enter the Marks for Term %d",(i+1));
printf("\n English 1 : ");
scanf("%d",&st[pos].result[i][0]);
printf("\n English 2 : ");
scanf("%d",&st[pos].result[i][1]);
printf("\n Mathematics : ");
scanf("%d",&st[pos].result[i][2]);
printf("\n Physics : ");
scanf("%d",&st[pos].result[i][3]);
printf("\n Chemistry : ");
scanf("%d",&st[pos].result[i][4]);
printf("\n Biology : ");
scanf("%d",&st[pos].result[i][5]);

}
}
 void display()
{
int n, found=0;
printf("\n Enter the roll number... ");
scanf("%d",&n);
for(i=0;i<=pos;i++)
{
if(st[i].roll == n)
{
found=1;
printf("\n\n %s",st[i].name);
printf("\n\n Subject \t Term-1 \t Term-2");
printf("\n\n English 1 ");
for(j=0;j<4;j++)
printf("\t\t %d ",st[i].result[j][0]);
printf("\n\n English 2 ");
for(j=0;j<4;j++)
printf("\t\t %d ",st[i].result[j][1]);
printf("\n\n Mathematics ");
for(j=0;j<4;j++)
printf("\t\t %d ",st[i].result[j][2]);
printf("\n\n Physics ");
for(j=0;j<4;j++)
printf("\t\t %d ",st[i].result[j][3]);
printf("\n\n Chemistry ");
for(j=0;j<4;j++)
printf("\t\t %d ",st[i].result[j][4]);
printf("\n\n Biology ");
for(j=0;j<4;j++)
printf("\t\t %d ",st[i].result[j][5]);

break;
}
}if(found == 0)
printf("\n Given roll number not exist");
}
