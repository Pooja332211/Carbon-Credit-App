import {
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const buyers = [

  {
    company:
      'GreenEarth Industries',

    sector:
      'Manufacturing',

    demand:
      '2,400 Credits',

    price:
      '₹980 / credit',

    location:
      'Bangalore',

    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72',
  },

  {
    company:
      'EcoFuture Energy',

    sector:
      'Renewable Energy',

    demand:
      '5,000 Credits',

    price:
      '₹1,120 / credit',

    location:
      'Mumbai',

    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
  },

  {
    company:
      'SustainAgri Foods',

    sector:
      'Food & Agriculture',

    demand:
      '1,800 Credits',

    price:
      '₹920 / credit',

    location:
      'Hyderabad',

    image:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118',
  },
];

export default function ESGMarketplace() {

  return (

    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#f4fff7',
      }}
      showsVerticalScrollIndicator={false}
    >

      {/* HERO */}

      <View
        style={{
          backgroundColor: '#063b3b',

          paddingTop: 70,
          paddingBottom: 40,
          paddingHorizontal: 24,

          borderBottomLeftRadius: 40,
          borderBottomRightRadius: 40,
        }}
      >

        <Text
          style={{
            color: '#9acd32',

            fontSize: 18,

            fontWeight: '800',

            marginBottom: 18,
          }}
        >
          ESG CARBON EXCHANGE
        </Text>

        <Text
          style={{
            color: '#ffffff',

            fontSize: 46,

            fontWeight: '900',

            lineHeight: 56,

            marginBottom: 20,
          }}
        >
          Buyer Marketplace 🏢
        </Text>

        <Text
          style={{
            color: '#dcfce7',

            fontSize: 18,

            lineHeight: 30,
          }}
        >
          Companies purchase verified carbon credits
          to meet ESG and sustainability goals.
        </Text>

      </View>

      {/* MARKET OVERVIEW */}

      <View
        style={{
          flexDirection: 'row',

          justifyContent:
            'space-between',

          paddingHorizontal: 20,

          marginTop: -24,

          marginBottom: 30,
        }}
      >

        {[
          ['₹980', 'Avg Price'],

          ['9,200', 'Credits Demand'],

          ['28', 'Active Buyers'],
        ].map((item, index) => (

          <View

            key={index}

            style={{
              width: '31%',

              backgroundColor: '#ffffff',

              borderRadius: 28,

              paddingVertical: 24,

              alignItems: 'center',

              elevation: 4,
            }}
          >

            <Text
              style={{
                color: '#16a34a',

                fontSize: 24,

                fontWeight: '900',

                marginBottom: 8,
              }}
            >
              {item[0]}
            </Text>

            <Text
              style={{
                color: '#6b7280',

                fontSize: 12,

                textAlign: 'center',

                fontWeight: '700',
              }}
            >
              {item[1]}
            </Text>

          </View>
        ))}

      </View>

      {/* BUYERS */}

      <View
        style={{
          paddingHorizontal: 20,
        }}
      >

        <Text
          style={{
            color: '#063b3b',

            fontSize: 34,

            fontWeight: '900',

            marginBottom: 24,
          }}
        >
          Active ESG Buyers ⚡
        </Text>

        {buyers.map((item, index) => (

          <View

            key={index}

            style={{
              backgroundColor: '#ffffff',

              borderRadius: 36,

              overflow: 'hidden',

              marginBottom: 28,
            }}
          >

            <Image
              source={{
                uri: item.image,
              }}

              style={{
                width: '100%',
                height: 220,
              }}
            />

            <View
              style={{
                padding: 24,
              }}
            >

              <Text
                style={{
                  color: '#063b3b',

                  fontSize: 28,

                  fontWeight: '900',

                  marginBottom: 10,
                }}
              >
                {item.company}
              </Text>

              <Text
                style={{
                  color: '#6b7280',

                  fontSize: 16,

                  marginBottom: 8,
                }}
              >
                {item.sector}
              </Text>

              <Text
                style={{
                  color: '#16a34a',

                  fontSize: 18,

                  fontWeight: '800',

                  marginBottom: 20,
                }}
              >
                {item.location}
              </Text>

              {/* DETAILS */}

              <View
                style={{
                  flexDirection: 'row',

                  justifyContent:
                    'space-between',

                  marginBottom: 24,
                }}
              >

                <View
                  style={{
                    backgroundColor:
                      '#f4fff7',

                    borderRadius: 22,

                    padding: 18,

                    width: '48%',
                  }}
                >

                  <Text
                    style={{
                      color: '#6b7280',

                      marginBottom: 8,
                    }}
                  >
                    Demand
                  </Text>

                  <Text
                    style={{
                      color: '#063b3b',

                      fontSize: 22,

                      fontWeight: '900',
                    }}
                  >
                    {item.demand}
                  </Text>

                </View>

                <View
                  style={{
                    backgroundColor:
                      '#f4fff7',

                    borderRadius: 22,

                    padding: 18,

                    width: '48%',
                  }}
                >

                  <Text
                    style={{
                      color: '#6b7280',

                      marginBottom: 8,
                    }}
                  >
                    Offer Price
                  </Text>

                  <Text
                    style={{
                      color: '#16a34a',

                      fontSize: 22,

                      fontWeight: '900',
                    }}
                  >
                    {item.price}
                  </Text>

                </View>

              </View>

              {/* BUTTON */}

              <TouchableOpacity
                style={{
                  backgroundColor: '#16a34a',

                  height: 68,

                  borderRadius: 24,

                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >

                <Text
                  style={{
                    color: '#ffffff',

                    fontSize: 20,

                    fontWeight: '900',
                  }}
                >
                  Sell Credits
                </Text>

              </TouchableOpacity>

            </View>

          </View>
        ))}

      </View>

      {/* MARKET INSIGHTS */}

      <View
        style={{
          margin: 20,

          backgroundColor: '#063b3b',

          borderRadius: 34,

          padding: 28,

          marginBottom: 60,
        }}
      >

        <Text
          style={{
            color: '#9acd32',

            fontSize: 18,

            marginBottom: 12,
          }}
        >
          MARKET TRENDS
        </Text>

        <Text
          style={{
            color: '#ffffff',

            fontSize: 34,

            fontWeight: '900',

            lineHeight: 44,

            marginBottom: 24,
          }}
        >
          2026 Carbon Economy 🌍
        </Text>

        {[
          'Carbon credit demand expected to rise rapidly.',

          'ESG compliance increasing across industries.',

          'Agricultural carbon markets expanding in India.',

          'Higher rewards for regenerative farming systems.',
        ].map((item, index) => (

          <View
            key={index}

            style={{
              flexDirection: 'row',

              marginBottom: 16,
            }}
          >

            <Text
              style={{
                color: '#9acd32',

                fontSize: 20,

                marginRight: 10,
              }}
            >
              ✓
            </Text>

            <Text
              style={{
                color: '#dcfce7',

                flex: 1,

                fontSize: 16,

                lineHeight: 28,
              }}
            >
              {item}
            </Text>

          </View>
        ))}

      </View>

    </ScrollView>
  );
}