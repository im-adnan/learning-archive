#include <stdio.h>
#include <stdlib.h>
struct list
{
    char ch;
    struct list *next;
} *top = NULL;
int push(char s)
{
    struct list *t;
    t = (struct list *)malloc(sizeof(struct list));
    t->ch = s;
    t->next = top;
    top = t;
}
int display()
{
    struct list *tmp;
    tmp = top;
    while (tmp != NULL)
    {
        printf("%c", tmp->ch);
        tmp = tmp->next;
    }
}
int main()
{
    char c;
    printf("Enter a string:\n");
    while (c != '\n')
    {
        c = getchar();
        push(c);
    }
    printf("Reversed string is: ");
    display();
}
