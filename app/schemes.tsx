import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const schemes = [

  {
    name:
      'Carbon Credit Trading Scheme (CCTS)',

    benefit:
      'Earn income from verified carbon credits.',

    subsidy:
      '₹700–₹1000 per carbon credit',

    eligibility:
      'Sustainable farming practices',
  },

  {
    name:
      'National Mission on Natural Farming',

    benefit:
      'Promotes chemical-free regenerative farming.',

    subsidy:
      '₹15,000 per hectare support',

    eligibility:
      'Organic / natural farmers',
  },

  {
    name:
      'PM-KUSUM Solar Scheme',

    benefit:
      'Solar pumps and renewable energy support.',

    subsidy:
      'Up to 60% subsidy',

    eligibility:
      'Farmers with irrigation needs',
  },

  {
    name:
      'Soil Health Card Scheme',

    benefit:
      'Free soil testing and nutrient recommendations.',

    subsidy:
      'Government supported',

    eligibility:
      'All farmers',
  },

  {
    name:
      'Paramparagat Krishi Vikas Yojana',

    benefit:
      'Supports organic and sustainable agriculture.',

    subsidy:
      '₹50,000 per hectare',

    eligibility:
      'Organic farming groups',
  },
];

export default function SchemesScreen() {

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
          GOVERNMENT SUPPORT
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
          Farmer Schemes 🇮🇳
        </Text>

        <Text
          style={{
            color: '#dcfce7',

            fontSize: 18,

            lineHeight: 30,
          }}
        >
          Explore government schemes,
          sustainability incentives,
          and carbon farming support programs.
        </Text>

      </View>

      {/* INTRO */}

      <View
        style={{
          margin: 20,

          backgroundColor: '#ffffff',

          borderRadius: 30,

          padding: 24,
        }}
      >

        <Text
          style={{
            color: '#063b3b',

            fontSize: 30,

            fontWeight: '900',

            marginBottom: 20,
          }}
        >
          Why These Schemes Matter 🌱
        </Text>

        {[
          'Increase farmer income',

          'Promote sustainable agriculture',

          'Support carbon credit generation',

          'Reduce farming costs',

          'Improve soil and water health',

          'Enable climate-resilient farming',
        ].map((item, index) => (

          <View
            key={index}

            style={{
              flexDirection: 'row',

              marginBottom: 14,
            }}
          >

            <Text
              style={{
                color: '#16a34a',

                fontSize: 20,

                marginRight: 10,
              }}
            >
              ✓
            </Text>

            <Text
              style={{
                color: '#4b5563',

                fontSize: 17,

                flex: 1,

                lineHeight: 28,
              }}
            >
              {item}
            </Text>

          </View>
        ))}

      </View>

      {/* SCHEMES */}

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
          Available Schemes ⚡
        </Text>

        {schemes.map((item, index) => (

          <View

            key={index}

            style={{
              backgroundColor: '#ffffff',

              borderRadius: 34,

              padding: 24,

              marginBottom: 22,
            }}
          >

            <Text
              style={{
                color: '#063b3b',

                fontSize: 24,

                fontWeight: '900',

                marginBottom: 18,
              }}
            >
              {item.name}
            </Text>

            <Text
              style={{
                color: '#4b5563',

                fontSize: 16,

                lineHeight: 28,

                marginBottom: 18,
              }}
            >
              {item.benefit}
            </Text>

            <View
              style={{
                backgroundColor: '#f4fff7',

                borderRadius: 22,

                padding: 18,

                marginBottom: 16,
              }}
            >

              <Text
                style={{
                  color: '#16a34a',

                  fontWeight: '800',

                  marginBottom: 8,
                }}
              >
                Financial Benefit
              </Text>

              <Text
                style={{
                  color: '#063b3b',

                  fontSize: 18,

                  fontWeight: '900',
                }}
              >
                {item.subsidy}
              </Text>

            </View>

            <View
              style={{
                backgroundColor: '#f4fff7',

                borderRadius: 22,

                padding: 18,

                marginBottom: 22,
              }}
            >

              <Text
                style={{
                  color: '#16a34a',

                  fontWeight: '800',

                  marginBottom: 8,
                }}
              >
                Eligibility
              </Text>

              <Text
                style={{
                  color: '#063b3b',

                  fontSize: 16,

                  lineHeight: 26,
                }}
              >
                {item.eligibility}
              </Text>

            </View>

            <TouchableOpacity
              style={{
                backgroundColor: '#16a34a',

                height: 62,

                borderRadius: 22,

                justifyContent: 'center',
                alignItems: 'center',
              }}
            >

              <Text
                style={{
                  color: '#ffffff',

                  fontSize: 18,

                  fontWeight: '900',
                }}
              >
                Apply / Learn More
              </Text>

            </TouchableOpacity>

          </View>
        ))}

      </View>

      {/* FINAL */}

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
          2026–2027 VISION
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
          Sustainable Farming Economy 🌍
        </Text>

        <Text
          style={{
            color: '#dcfce7',

            fontSize: 17,

            lineHeight: 30,
          }}
        >
          India’s carbon credit ecosystem
          is expected to create new income
          opportunities for farmers through
          regenerative agriculture,
          carbon markets,
          and climate-smart farming systems.
        </Text>

      </View>

    </ScrollView>
  );
}