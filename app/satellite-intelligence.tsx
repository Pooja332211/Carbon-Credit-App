import {
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const insights = [

  {
    title:
      'NDVI Vegetation Score',

    value:
      '0.84',

    status:
      'Healthy Vegetation',
  },

  {
    title:
      'Soil Moisture',

    value:
      '76%',

    status:
      'Optimal Water Retention',
  },

  {
    title:
      'Carbon Density',

    value:
      '18.4T',

    status:
      'High Sequestration Potential',
  },

  {
    title:
      'Drought Risk',

    value:
      'Low',

    status:
      'Climate Stable Zone',
  },
];

export default function SatelliteIntelligence() {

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
          SATELLITE AI SYSTEM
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
          Satellite Intelligence 🛰️
        </Text>

        <Text
          style={{
            color: '#dcfce7',

            fontSize: 18,

            lineHeight: 30,
          }}
        >
          Advanced NDVI analysis,
          vegetation monitoring,
          and AI-powered climate intelligence.
        </Text>

      </View>

      {/* SATELLITE IMAGE */}

      <View
        style={{
          margin: 20,

          backgroundColor: '#ffffff',

          borderRadius: 36,

          overflow: 'hidden',
        }}
      >

        <Image
          source={{
            uri:
              'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa',
          }}

          style={{
            width: '100%',
            height: 280,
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

              fontSize: 30,

              fontWeight: '900',

              marginBottom: 16,
            }}
          >
            Live Satellite Monitoring 🌍
          </Text>

          <Text
            style={{
              color: '#4b5563',

              fontSize: 16,

              lineHeight: 28,
            }}
          >
            Real-time remote sensing helps monitor
            crop health, vegetation density,
            soil moisture, and sustainability indicators.
          </Text>

        </View>

      </View>

      {/* AI INSIGHTS */}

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
          AI Climate Insights ⚡
        </Text>

        {insights.map((item, index) => (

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
                color: '#6b7280',

                fontSize: 16,

                marginBottom: 12,
              }}
            >
              {item.title}
            </Text>

            <Text
              style={{
                color: '#16a34a',

                fontSize: 42,

                fontWeight: '900',

                marginBottom: 12,
              }}
            >
              {item.value}
            </Text>

            <Text
              style={{
                color: '#063b3b',

                fontSize: 18,

                fontWeight: '700',
              }}
            >
              {item.status}
            </Text>

          </View>
        ))}

      </View>

      {/* BENEFITS */}

      <View
        style={{
          margin: 20,

          backgroundColor: '#063b3b',

          borderRadius: 34,

          padding: 28,
        }}
      >

        <Text
          style={{
            color: '#9acd32',

            fontSize: 18,

            marginBottom: 12,
          }}
        >
          SATELLITE BENEFITS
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
          Smart Monitoring System 🌱
        </Text>

        {[
          'Detect crop stress early',

          'Improve irrigation efficiency',

          'Track sustainability improvements',

          'Support carbon verification process',

          'Enable AI-driven farming decisions',

          'Reduce climate and drought risks',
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

      {/* ACTIONS */}

      <View
        style={{
          paddingHorizontal: 20,

          marginTop: 30,

          marginBottom: 60,
        }}
      >

        <TouchableOpacity
          style={{
            backgroundColor: '#16a34a',

            height: 72,

            borderRadius: 24,

            justifyContent: 'center',
            alignItems: 'center',

            marginBottom: 18,
          }}
        >

          <Text
            style={{
              color: '#ffffff',

              fontSize: 22,

              fontWeight: '900',
            }}
          >
            Generate NDVI Report
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#ffffff',

            height: 72,

            borderRadius: 24,

            justifyContent: 'center',
            alignItems: 'center',
          }}
        >

          <Text
            style={{
              color: '#063b3b',

              fontSize: 22,

              fontWeight: '900',
            }}
          >
            Export Satellite Analysis
          </Text>

        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}