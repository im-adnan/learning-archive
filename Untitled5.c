#include<stdio.h>
#include<conio.h>
void main()
{
int A[3][3],B[3][3],C[3][3],D[3][3],i,j,k;
printf("ENTER 3X3 MATRIX A VALUES\n");
for(i=0;i<3;i++)
{
for(j=0;j<3;j++)
{
scanf("%d",&A[i][j]);
}
}
printf("ENTER 3X3 MATRIX B VALUES\n");
for(i=0;i<3;i++)
{
for(j=0;j<3;j++)
{
scanf("%d",&B[i][j]);
}
}
printf("ENTER 3X3 MATRIX C VALUES\n");
for(i=0;i<3;i++)
{
for(j=0;j<3;j++)
{
scanf("%d",&C[i][j]);
}
}
//logic
for(i=0;i<3;i++)
{
for(j=0;j<3;j++)
{
D[i][j]=0;
for(k=0;k<3;k++)
{
D[i][j]=D[i][j]+A[i][k]*B[k][j];
}
D[i][j]=D[i][j]+C[i][k];
}
}
}

