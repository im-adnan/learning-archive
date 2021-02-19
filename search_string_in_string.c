#include<stdio.h>
#include<string.h>

int main()
{
  char s[30], t[20];
  char *found;
  puts("Enter the first string(Paragraph): ");
  gets(s);
  puts("Enter the string(Keyword) to be searched: ");
  gets(t);
  found=strstr(s,t);
  if(found)
    printf("Second String is found in the First String at %d position.\n",found-s);
   else
    printf("-1");
  return 0;
}
