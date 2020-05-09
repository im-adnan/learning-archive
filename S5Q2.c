#include<stdio.h>
#include<conio.h>
int num[10], rear=0,front=0;
add()
{
int n;
printf("Enter numbers(5 only)\n");
if(rear<5)
{
printf("num="); scanf("%d",&n);
num[rear]=n; rear++;add();} else{rear=rear-1; return;}
}
display(front)
{
if(front==rear){
printf("q empty"); return;}
printf("The numbers in reverse order are:\n");
while(front<=rear){
printf("\n%d",num[rear]); rear--;}
}
main()
{ int f;
add();
display();
}
