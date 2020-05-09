#include<iostream>
using namespace std;
class player
{
    public:
    player()
       {
         cout<<"\n Constructor called \n";
      }

    void setnum_of_player(int num);
    int getnum_of_player(void);

    ~player()
      {
         cout<<"\n Destructor called \n";
    }

    private:
        int num_of_player;
};
class cricket_player : public player
    {
        cricket_player()
        {
         cout<<"\n Constructor called \n";
        }

        void setnum_of_cricket_player(int num);
        int getnum_of_cricket_player(void);
        ~cricket_player()
        {
            cout<<"\n Destructor called \n";
        }

    private:

    int num_of_cricket_player;

};

        class football_player : public player
    {
        football_player()
          {
         cout<<"\n Constructor called \n";
    }

    void setnum_of_football_player(int num);
    int getnum_of_football_player(void);

        ~football_player()

         {
         cout<<"\n Destructor called \n";
    }

    private:

    int num_of_football_player;

};


        class hockey_player : public player
    {
        hockey_player()
          {
         cout<<"\n Constructor called \n";
    }

    void setnum_of_ hockey_player(int num);
    int getnum_of_ hockey_player(void);

        ~hockey_player()

         {
         cout<<"\n Destructor called \n";
    }

    private:

    int num_of_ hockey_player;
    };

int main()
