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

        void setnum_ofcricket_player(int num);
        int getnum_ofcricket_player(void);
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

    void setNumOfCities(int num);
    int getNumOfCities(void);

        ~football_player()

         {
         cout<<"\n Destructor called \n";
    }

    private:

    int num_of_cities;

};


        class hockey_player : public player
    {
        hockey_player()
          {
         cout<<"\n Constructor called \n";
    }

    void setNumOfCities(int num);
    int getNumOfCities(void);

        ~hockey_player()

         {
         cout<<"\n Destructor called \n";
    }

    private:

    int num_of_cities;
    };

int main()
