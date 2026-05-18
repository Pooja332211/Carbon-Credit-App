import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useRouter,
} from 'expo-router';

export default function MarketplaceScreen() {

  const router = useRouter();

  const projects = [

    {
      title:
        'Rice Carbon Exchange',

      location:
        'Mandya, Karnataka',

      image:
        'https://images.unsplash.com/photo-1500937386664-56d1dfef3854',

      credits:
        '2,400 Credits',

      price:
        '₹820/Credit',

      co2:
        '18.4T CO₂',
    },

    {
      title:
        'Organic Soil Program',

      location:
        'Tamil Nadu',

      image:
        'https://images.unsplash.com/photo-1464226184884-fa280b87c399',

      credits:
        '1,820 Credits',

      price:
        '₹910/Credit',

      co2:
        '14.2T CO₂',
    },

    {
      title:
        'Millet Regeneration Project',

      location:
        'Maharashtra',

      image:
        'https://images.unsplash.com/photo-1501004318641-b39e6451bec6',

      credits:
        '980 Credits',

      price:
        '₹760/Credit',

      co2:
        '9.8T CO₂',
    },
  ];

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
            marginBottom: 16,
          }}
        >
          VERIFIED MARKETPLACE
        </Text>

        <Text
          style={{
            color: '#ffffff',
            fontSize: 48,
            fontWeight: '900',
            lineHeight: 58,
            marginBottom: 20,
          }}
        >
          Carbon Credit Market 💰
        </Text>

        <Text
          style={{
            color: '#dcfce7',
            fontSize: 18,
            lineHeight: 30,
          }}
        >
          Invest in regenerative agriculture,
          verified carbon projects,
          and sustainable farming ecosystems.
        </Text>

      </View>

      {/* MARKET STATS */}

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',

          paddingHorizontal: 22,

          marginTop: -24,
          marginBottom: 30,
        }}
      >

        {[
          ['₹8.4Cr', 'Market Volume'],

          ['4,820', 'Credits'],

          ['94%', 'Verified'],
        ].map((item, index) => (

          <View

            key={index}

            style={{
              width: '31%',

              backgroundColor: '#ffffff',

              borderRadius: 28,

              paddingVertical: 24,

              alignItems: 'center',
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
                textAlign: 'center',
                fontSize: 12,
                fontWeight: '700',
              }}
            >
              {item[1]}
            </Text>

          </View>
        ))}

      </View>

      {/* PROJECTS */}

      <View
        style={{
          paddingHorizontal: 22,
          paddingBottom: 50,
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
          Featured Projects 🌱
        </Text>

        {projects.map((item, index) => (

          <TouchableOpacity

            key={index}

            activeOpacity={0.9}

            onPress={() =>
              router.push(
                '/project-details'
              )
            }

            style={{
              backgroundColor: '#ffffff',

              borderRadius: 34,

              overflow: 'hidden',

              marginBottom: 28,
            }}
          >

            {/* IMAGE */}

            <Image
              source={{
                uri: item.image,
              }}

              style={{
                width: '100%',
                height: 240,
              }}
            />

            {/* CONTENT */}

            <View
              style={{
                padding: 24,
              }}
            >

              <Text
                style={{
                  color: '#063b3b',
                  fontSize: 30,
                  fontWeight: '900',
                  marginBottom: 10,
                }}
              >
                {item.title}
              </Text>

              <Text
                style={{
                  color: '#6b7280',
                  fontSize: 16,
                  marginBottom: 22,
                }}
              >
                📍 {item.location}
              </Text>

              {/* GRID */}

              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  justifyContent:
                    'space-between',

                  marginBottom: 24,
                }}
              >

                {[
                  [
                    'Credits',
                    item.credits,
                  ],

                  [
                    'Price',
                    item.price,
                  ],

                  [
                    'Impact',
                    item.co2,
                  ],

                  [
                    'Status',
                    'Verified',
                  ],
                ].map((card, i) => (

                  <View

                    key={i}

                    style={{
                      width: '48%',

                      backgroundColor:
                        '#f4fff7',

                      borderRadius: 22,

                      padding: 18,

                      marginBottom: 14,
                    }}
                  >

                    <Text
                      style={{
                        color: '#6b7280',
                        marginBottom: 8,
                      }}
                    >
                      {card[0]}
                    </Text>

                    <Text
                      style={{
                        color: '#063b3b',
                        fontWeight: '900',
                        fontSize: 18,
                      }}
                    >
                      {card[1]}
                    </Text>

                  </View>
                ))}

              </View>

              {/* BUTTON */}

              <TouchableOpacity

                onPress={() =>
                  router.push(
                    '/buy-credits'
                  )
                }

                style={{
                  backgroundColor: '#16a34a',

                  height: 64,

                  borderRadius: 22,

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
                  Buy Carbon Credits
                </Text>

              </TouchableOpacity>

            </View>

          </TouchableOpacity>
        ))}

      </View>

    </ScrollView>
  );
}