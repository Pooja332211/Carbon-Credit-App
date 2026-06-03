export const API_BASE_URL =
  "http://10.129.122.163:8000";
  import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const recommendations = [

  {
    crop:
      'Rice Farming',

    score:
      '94%',

    advice:
      'Adopt Alternate Wetting and Drying (AWD) irrigation to reduce methane emissions and improve carbon credit eligibility.',

    benefits: [
      'Save 28% irrigation water',
      'Higher carbon credits',
      'Improved soil health',
    ],
  },

  {
    crop:
      'Millet Farming',

    score:
      '91%',

    advice:
      'Millets require lower water and fertilizer usage, making them highly sustainable for regenerative agriculture.',

    benefits: [
      'Climate resilient crop',
      'Lower cultivation cost',
      'Strong sustainability score',
    ],
  },

  {
    crop:
      'Agroforestry',

    score:
      '98%',

    advice:
      'Integrating trees with crops increases biodiversity and carbon sequestration significantly.',

    benefits: [
      'High carbon earning potential',
      'Long-term sustainability',
      'Improved biodiversity',
    ],
  },
];

export default function AIRecommendations() {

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
          AI FARM INTELLIGENCE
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
          Smart Recommendations 🧠
        </Text>

        <Text
          style={{
            color: '#dcfce7',

            fontSize: 18,

            lineHeight: 30,
          }}
        >
          AI-powered recommendations for
          sustainable farming,
          carbon optimization,
          and climate-smart agriculture.
        </Text>

      </View>

      {/* OVERVIEW */}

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
          ['94%', 'AI Accuracy'],

          ['28%', 'Water Saved'],

          ['₹18K', 'Projected Gain'],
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

      {/* RECOMMENDATIONS */}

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
          AI Sustainability Reports ⚡
        </Text>

        {recommendations.map((item, index) => (

          <View

            key={index}

            style={{
              backgroundColor: '#ffffff',

              borderRadius: 36,

              padding: 24,

              marginBottom: 28,
            }}
          >

            {/* TOP */}

            <View
              style={{
                flexDirection: 'row',

                justifyContent:
                  'space-between',

                alignItems: 'center',

                marginBottom: 18,
              }}
            >

              <Text
                style={{
                  color: '#063b3b',

                  fontSize: 28,

                  fontWeight: '900',
                }}
              >
                {item.crop}
              </Text>

              <View
                style={{
                  backgroundColor:
                    '#16a34a',

                  borderRadius: 18,

                  paddingHorizontal: 14,

                  paddingVertical: 8,
                }}
              >

                <Text
                  style={{
                    color: '#ffffff',

                    fontWeight: '900',
                  }}
                >
                  {item.score}
                </Text>

              </View>

            </View>

            {/* AI ADVICE */}

            <Text
              style={{
                color: '#4b5563',

                fontSize: 16,

                lineHeight: 28,

                marginBottom: 22,
              }}
            >
              {item.advice}
            </Text>

            {/* BENEFITS */}

            {item.benefits.map(
              (
                benefit,
                benefitIndex
              ) => (

                <View
                  key={benefitIndex}

                  style={{
                    flexDirection: 'row',

                    marginBottom: 14,
                  }}
                >

                  <Text
                    style={{
                      color: '#16a34a',

                      fontSize: 18,

                      marginRight: 10,
                    }}
                  >
                    ✓
                  </Text>

                  <Text
                    style={{
                      color: '#063b3b',

                      fontSize: 16,

                      fontWeight: '700',

                      flex: 1,

                      lineHeight: 26,
                    }}
                  >
                    {benefit}
                  </Text>

                </View>
              )
            )}

            {/* ACTION */}

            <TouchableOpacity
              style={{
                backgroundColor: '#16a34a',

                height: 64,

                borderRadius: 22,

                justifyContent: 'center',
                alignItems: 'center',

                marginTop: 20,
              }}
            >

              <Text
                style={{
                  color: '#ffffff',

                  fontSize: 20,

                  fontWeight: '900',
                }}
              >
                Apply AI Recommendation
              </Text>

            </TouchableOpacity>

          </View>
        ))}

      </View>

      {/* FINAL INSIGHTS */}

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
          AI FORECAST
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
          Future Sustainability Outlook 🌍
        </Text>

        {[
          'Carbon farming demand increasing rapidly.',

          'Regenerative practices expected to gain higher rewards.',

          'Satellite-based verification becoming standard.',

          'AI farming recommendations improve profitability and sustainability.',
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