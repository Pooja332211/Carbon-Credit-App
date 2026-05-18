import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ProfileScreen() {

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

          paddingBottom: 50,

          paddingHorizontal: 24,

          borderBottomLeftRadius: 40,

          borderBottomRightRadius: 40,

          alignItems: 'center',
        }}
      >

        <Image
          source={{
            uri:
              'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
          }}

          style={{
            width: 120,
            height: 120,

            borderRadius: 60,

            marginBottom: 20,

            borderWidth: 4,

            borderColor: '#16a34a',
          }}
        />

        <Text
          style={{
            color: '#ffffff',

            fontSize: 34,

            fontWeight: '900',

            marginBottom: 10,
          }}
        >
          Ramesh Gowda
        </Text>

        <Text
          style={{
            color: '#9acd32',

            fontSize: 18,

            fontWeight: '700',

            marginBottom: 12,
          }}
        >
          Regenerative Farmer 🌱
        </Text>

        <Text
          style={{
            color: '#dcfce7',

            textAlign: 'center',

            fontSize: 16,

            lineHeight: 28,
          }}
        >
          AI-powered sustainable agriculture
          and verified carbon farming ecosystem member.
        </Text>

      </View>

      {/* PROFILE STATS */}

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
          ['42 Acres', 'Farm Area'],

          ['18.4T', 'CO₂ Saved'],

          ['94%', 'AI Score'],
        ].map((item, index) => (

          <View

            key={index}

            style={{
              width: '31%',

              backgroundColor: '#ffffff',

              borderRadius: 26,

              paddingVertical: 24,

              alignItems: 'center',

              elevation: 4,
            }}
          >

            <Text
              style={{
                color: '#16a34a',

                fontSize: 22,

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

      {/* FARM DETAILS */}

      <View
        style={{
          marginHorizontal: 20,

          backgroundColor: '#ffffff',

          borderRadius: 36,

          padding: 26,

          marginBottom: 30,
        }}
      >

        <Text
          style={{
            color: '#063b3b',

            fontSize: 32,

            fontWeight: '900',

            marginBottom: 24,
          }}
        >
          Farm Details 🚜
        </Text>

        {[
          ['Location', 'Mandya, Karnataka'],

          ['Crop Type', 'Rice & Millets'],

          ['Farming Style', 'Organic Regenerative'],

          ['Water Efficiency', '82%'],

          ['Carbon Credits', '2,480'],
        ].map((item, index) => (

          <View

            key={index}

            style={{
              flexDirection: 'row',

              justifyContent:
                'space-between',

              marginBottom: 20,
            }}
          >

            <Text
              style={{
                color: '#6b7280',

                fontSize: 16,
              }}
            >
              {item[0]}
            </Text>

            <Text
              style={{
                color: '#063b3b',

                fontSize: 16,

                fontWeight: '800',
              }}
            >
              {item[1]}
            </Text>

          </View>
        ))}

      </View>

      {/* ACHIEVEMENTS */}

      <View
        style={{
          marginHorizontal: 20,

          backgroundColor: '#ffffff',

          borderRadius: 36,

          padding: 26,

          marginBottom: 30,
        }}
      >

        <Text
          style={{
            color: '#063b3b',

            fontSize: 32,

            fontWeight: '900',

            marginBottom: 24,
          }}
        >
          Achievements 🏆
        </Text>

        {[
          'Top 5% Sustainability Performer',

          'Verified Carbon Reduction Farm',

          'AI Recommended Regenerative Model',

          'Water Conservation Excellence',
        ].map((item, index) => (

          <View
            key={index}

            style={{
              flexDirection: 'row',

              marginBottom: 18,
            }}
          >

            <Text
              style={{
                color: '#16a34a',

                fontSize: 20,

                marginRight: 12,
              }}
            >
              ✓
            </Text>

            <Text
              style={{
                color: '#4b5563',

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

      {/* ACTIONS */}

      <View
        style={{
          paddingHorizontal: 20,

          marginBottom: 50,
        }}
      >

        <TouchableOpacity
          style={{
            backgroundColor: '#16a34a',

            height: 72,

            borderRadius: 24,

            justifyContent: 'center',
            alignItems: 'center',

            marginBottom: 16,
          }}
        >

          <Text
            style={{
              color: '#ffffff',

              fontSize: 22,

              fontWeight: '900',
            }}
          >
            Export Sustainability Report
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#063b3b',

            height: 72,

            borderRadius: 24,

            justifyContent: 'center',
            alignItems: 'center',
          }}
        >

          <Text
            style={{
              color: '#ffffff',

              fontSize: 22,

              fontWeight: '900',
            }}
          >
            View Carbon History
          </Text>

        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}