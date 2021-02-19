/*Creation and deletion of linked list*/
#include <stdio.h>
#include <stdlib.h>
#define NULL 0
struct student
{
    char name[15];
    int roll_no;
    struct student *next;
} * stud, *first;
/*creation of list*/
list_create(struct student *s1)
{
    printf("Enter roll number:-1 to terminate\n");
    scanf("%d", &s1->roll_no);
    if (s1->roll_no != -1)
    {
        printf("Enter name: ");
        scanf("%s", s1->name);
        s1->next = (struct student *)malloc(sizeof(struct student));
        list_create(s1->next);
    }
    else
    {
        s1->next = NULL;
        return;
    }
}
/*Display the list */
display_list(struct student *s1)
{
    if (first->next == NULL)
    {
        printf("List is empty");
        getch();
        return 0;
    }
    while (s1->next)
    {
        printf("%d\t%s\n", s1->roll_no, s1->name);
        s1 = s1->next;
    }
    return 0;
}
/*Delete from list */
delete_element(struct student *start)
{
    struct student *temp, *t;
    int roll, flag = 0;
    if (first->next == NULL)
    {
        printf("List empty");
        getch();
        return 0;
    }
    printf("Enter rollnumber to delete\n");
    scanf("%d", &roll);
    if (start->roll_no == roll)
    {
        temp = start->next;
        free(start);
        first = temp;
        return 0;
    }
    /* any other node */
    t = start;           /*store previous node t*/
    start = start->next; /*point next node */
    while (start)
    {
        if (start->roll_no == roll)
        {
            temp = start->next;
            free(start);
            t->next = temp;
            return;
        }
        t = t->next;
        start = start->next;
        flag = 1;
    }
    if (flag == 1)
    {
        printf("Rollnumber not found");
        return (0);
    }
}
main()
{
    int choice = 0;
    stud = (struct student *)malloc(sizeof(struct student));
    first = stud;
    first->next = NULL;
    while (choice != 4)
    {
        printf("MENU\n\n");
        printf("Create....1\n\nDisplay...2\n\nDelete...3\n\nExit...4\n\n");
        printf("Enter choice\n");
        scanf("%d", &choice);
        switch (choice)
        {
        case 1:
            list_create(stud);
            break;
        case 2:
            display_list(stud);
            break;
        case 3:
            delete_element(stud);
            break;
        case 4:
            break;
        }
    }
    return 0;
}
