#include <stdio.h>
#include <stdlib.h>
struct node
{
    int data;
    struct node *link;
};
void addqatend(struct node **, struct node **, int);
void addqatbeg(struct node **, struct node **, int);
int delqatbeg(struct node **, struct node **);
int main()
{
    struct node *front, *rear;
    int item;
    front = rear = NULL;
    addqatend(&front, &rear, 11);
    addqatend(&front, &rear, 81);
    addqatend(&front, &rear, 16);
    addqatend(&front, &rear, 45);
    int q_display(front);
    printf("\nnumber of elements in the que=%d", count(front));
    printf("\nitems taken from q\n");
    item = delqatbeg(&front, &rear);
    printf("%d ", item);
    printf("\nafter deletion\n");
    q_display(front);
}
/*adds a new element at end **/
void addqatend(struct node **f, struct node **r, int item)
{
    struct node *q;
    q = (struct node *)malloc(sizeof(struct node));
    q->data = item;
    q->link = NULL;
    /**if q empty**/
    if (*f == NULL)
        *f = q;
    else
        (*r)->link = q;
    *r = q;
}
/*add at begin**/
void addqatbeg(struct node **f, struct node **r, int item)
{
    struct node *q;
    int t;
    q = (struct node *)malloc(sizeof(struct node));
    q->data = item;
    q->link = NULL;
    /**if q empty**/
    if (*f == NULL)
        *f = *r = q;
    else
        q->link = *f;
    *r = *f;
    *f = q;
}
/*removes from front ***/
int delqatbeg(struct node **f, struct node **r)
{
    struct node *q;
    int item;
    if (*f == NULL)
        printf("q empty");
    else
        q = *f;
    item = q->data;
    *f = q->link;
    free(q);
    /*if q becom empty after delet*/
    if (*f == NULL)
        *r = NULL;
    return item;
}
/*remove from rear end ***/
int delqatend(struct node **f, struct node **r)
{
    struct node *q, *rleft, *temp;
    int item;
    temp = *f;
    if (*r == NULL)
        printf("q empty");
    else
        /*traverse q to find the prevous element adrs*/
        while (temp != *r)
        {
            rleft = temp;
            temp = temp->link;
        }
    /*delete the node*/
    q = *r;
    item = q->data;
    free(q);
    *r = rleft;
    (*r)->link = NULL;
    /*if q becom empty after delet*/
    if (*r == NULL)
        *f = NULL;
    return item;
}
/*to display**/
int q_display(struct node *q)
{
    printf("\nfront->");
    while (q != NULL)
    {
        if (q->link == NULL)
            printf("<-rear");
        printf("%2d ", q->data);
        q = q->link;
    }
}
/*count nodes**/
int count(struct node *q)
{
    int c = 0;
    while (q != NULL)
    {
        q = q->link;
        c++;
    }
    return 0;
}
