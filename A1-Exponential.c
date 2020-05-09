#include<stdio.h>

#include<math.h>


int main() {
  int X, n;

  printf("Enter Number X: ");
  scanf("%d", & X);
  printf("Enter Power n: ");
  scanf("%d", & n);

  int power(int X, int n) {
    if (n == 0)

      return 1;

    else if (n % 2 == 0)

      return power(X, n / 2) * power(X, n / 2);

    else

      return X * power(X, n / 2) * power(X, n / 2);
  }
  printf("Result is: %d", power(X, n));
  return 0;
}