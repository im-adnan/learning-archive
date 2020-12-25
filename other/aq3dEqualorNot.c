 #include <stdio.h>
 int main()
 {
 int n1, n2, n3;
 printf("Enter three numbers: ");
 scanf("%d%d%d",&n1,&n2,&n3);

 if(n1==n2||n2==n3||n3==n1)
 {
 printf("number are equal");
 }
 else
 printf("number are not equal");
 return 0;
  }