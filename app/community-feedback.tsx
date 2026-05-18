import {
    Image,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import {
    useState,
} from 'react';

const stories = [

  {
    name:
      'Ramesh Gowda',

    place:
      'Mandya, Karnataka',

    crop:
      'Rice Farming',

    earning:
      '₹18,000 earned',

    feedback:
      'Water-saving irrigation and regenerative farming improved my soil quality and carbon earnings.',

    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
  },

  {
    name:
      'Savitri Devi',

    place:
      'Nashik, Maharashtra',

    crop:
      'Organic Millet Farming',

    earning:
      '₹12,500 earned',

    feedback:
      'The AI recommendations helped reduce fertilizer usage and improve sustainability score.',

    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
  },
];

export default function CommunityFeedback() {

  const [message, setMessage] =
    useState('');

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
          FARMER COMMUNITY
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
          Community Feedback 👨‍🌾
        </Text>

        <Text
          style={{
            color: '#dcfce7',

            fontSize: 18,

            lineHeight: 30,
          }}
        >
          Learn from farmer experiences,
          sustainability journeys,
          and regenerative farming success stories.
        </Text>

      </View>

      {/* STORIES */}

      <View
        style={{
          paddingHorizontal: 20,

          marginTop: 24,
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
          Farmer Success Stories 🌱
        </Text>

        {stories.map((item, index) => (

          <View

            key={index}

            style={{
              backgroundColor: '#ffffff',

              borderRadius: 34,

              padding: 24,

              marginBottom: 24,
            }}
          >

            {/* TOP */}

            <View
              style={{
                flexDirection: 'row',

                marginBottom: 20,
              }}
            >

              <Image
                source={{
                  uri: item.image,
                }}

                style={{
                  width: 70,
                  height: 70,

                  borderRadius: 35,

                  marginRight: 16,
                }}
              />

              <View
                style={{
                  flex: 1,
                }}
              >

                <Text
                  style={{
                    color: '#063b3b',

                    fontSize: 24,

                    fontWeight: '900',

                    marginBottom: 6,
                  }}
                >
                  {item.name}
                </Text>

                <Text
                  style={{
                    color: '#6b7280',

                    fontSize: 16,

                    marginBottom: 6,
                  }}
                >
                  {item.place}
                </Text>

                <Text
                  style={{
                    color: '#16a34a',

                    fontWeight: '800',
                  }}
                >
                  {item.crop}
                </Text>

              </View>

            </View>

            {/* FEEDBACK */}

            <Text
              style={{
                color: '#4b5563',

                fontSize: 16,

                lineHeight: 28,

                marginBottom: 20,
              }}
            >
              “{item.feedback}”
            </Text>

            {/* EARNINGS */}

            <View
              style={{
                backgroundColor: '#f4fff7',

                borderRadius: 22,

                padding: 18,
              }}
            >

              <Text
                style={{
                  color: '#16a34a',

                  fontWeight: '800',

                  marginBottom: 8,
                }}
              >
                Carbon Earnings
              </Text>

              <Text
                style={{
                  color: '#063b3b',

                  fontSize: 22,

                  fontWeight: '900',
                }}
              >
                {item.earning}
              </Text>

            </View>

          </View>
        ))}

      </View>

      {/* SHARE EXPERIENCE */}

      <View
        style={{
          margin: 20,

          backgroundColor: '#ffffff',

          borderRadius: 34,

          padding: 24,
        }}
      >

        <Text
          style={{
            color: '#063b3b',

            fontSize: 32,

            fontWeight: '900',

            marginBottom: 20,
          }}
        >
          Share Your Experience ✍️
        </Text>

        <TextInput
          value={message}
          onChangeText={setMessage}

          multiline

          placeholder="Share your farming and carbon journey..."

          placeholderTextColor="#9ca3af"

          style={{
            backgroundColor: '#f4fff7',

            minHeight: 140,

            borderRadius: 24,

            padding: 20,

            textAlignVertical: 'top',

            fontSize: 16,

            marginBottom: 24,
          }}
        />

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

              fontSize: 22,

              fontWeight: '900',
            }}
          >
            Submit Feedback
          </Text>

        </TouchableOpacity>

      </View>

      {/* IMPACT */}

      <View
        style={{
          marginHorizontal: 20,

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
          COMMUNITY IMPACT
        </Text>

        <Text
          style={{
            color: '#ffffff',

            fontSize: 34,

            fontWeight: '900',

            lineHeight: 44,

            marginBottom: 20,
          }}
        >
          Growing Sustainable Agriculture 🌍
        </Text>

        {[
          '1,800+ farmers connected',

          '₹28L+ estimated carbon income',

          'Water savings across multiple districts',

          'Improved soil and biodiversity practices',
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