#include <iostream>
#include <vector>

using namespace std;

int main() {
    vector<int> sample = {1, 3, 5, 7};

    for (int value : sample) {
        cout << value << ' ';
    }

    cout << '\n';
    return 0;
}
