# PROJECT REPORT
## on
# AI Climate Intelligence And Carbon Credit Ecosystem Platform

**Submitted in partial fulfillment of the requirements for the award of degree**
## MASTER OF COMPUTER APPLICATIONS
### of
## KLE TECHNOLOGICAL UNIVERSITY

**by**
### Ms. Pooja C. Sattigeri
**(USN: 01FE24MCA020)**

---

## DEPARTMENT OF COMPUTER APPLICATIONS
## KLE TECHNOLOGICAL UNIVERSITY
**Vidyanagar, Hubballi-580031 Karnataka.**
**July- 2026**

---
page_break
---

# A Project Report on
# AI Climate Intelligence And Carbon Credit Ecosystem Platform

**Submitted in partial fulfillment of the requirements for the award of degree**
## MASTER OF COMPUTER APPLICATIONS
### of
## KLE TECHNOLOGICAL UNIVERSITY

**by**
### Ms. Pooja C. Sattigeri
**(USN: 01FE24MCA020)**

**under the guidance of**

| Internal Guide | External Guide |
| :--- | :--- |
| **Prof. Anusha Hiremath** | **Mrs. Sudha R. Karbari** |
| Assistant Professor, | Director, |
| Dept. of Computer Applications, | Arkashine Innovations Private Limited, |
| KLE Technological University. | Basaveshwaranagar, Bangalore. |

---

## DEPARTMENT OF COMPUTER APPLICATIONS
## KLE TECHNOLOGICAL UNIVERSITY
**Vidyanagar, Hubballi-580031 Karnataka.**
**July- 2026**

---
page_break
---

# DEPARTMENT OF COMPUTER APPLICATIONS
# KLE TECHNOLOGICAL UNIVERSITY

## CERTIFICATE

This is to certify that the project work entitled **"AI Climate Intelligence And Carbon Credit Ecosystem Platform"** submitted in partial fulfillment of the requirements for the award of degree of **Master of Computer Applications of KLE Technological University, Hubballi, Karnataka** is a result of the bonafide work carried out by **Ms. Pooja C. Sattigeri (USN: 01FE24MCA020)** during the academic year **2025-2026**.

| Prof. Anusha Hiremath | Dr. P. R. Patil | Dr. B. S. Anami |
| :--- | :--- | :--- |
| **Project Guide,** | **Head of Department,** | **Registrar,** |
| Assistant Professor, | Professor, | KLE Technological |
| Dept. of Computer Applications. | Dept. of Computer Applications. | University. |

### Viva-Voce Examination
**Name of the Examiners:**
1. __________________________________
2. __________________________________

**Signature with Date:**
1. __________________________________
2. __________________________________

---
page_break
---

# ACKNOWLEDGEMENT

The successful completion of this internship project would not have been possible without the guidance, encouragement, and support of many individuals. I take this opportunity to express my sincere gratitude to all those who have contributed directly and indirectly to the successful completion of this project.

First and foremost, I express my heartfelt gratitude to **Prof. Anusha Hiremath**, Assistant Professor, Department of Computer Applications, KLE Technological University, for her valuable guidance, constant encouragement, constructive suggestions, and continuous support throughout this project.

I express my sincere gratitude to **Mrs. Sudha R. Karbari**, Director, **Arkashine Innovations Private Limited**, Basaveshwaranagar, Bangalore, for providing me with the opportunity to undertake my internship and for her guidance, encouragement, and valuable industry insights throughout the internship.

I sincerely thank **Dr. P. R. Patil**, Professor and Head of the Department, Department of Computer Applications, KLE Technological University, for providing the necessary facilities and continuous encouragement during the course of this project.

I also thank all the faculty members and non-teaching staff of the Department of Computer Applications for their valuable support and cooperation.

Finally, I express my heartfelt gratitude to my parents, family members, and friends for their unconditional support, encouragement, and motivation throughout my academic journey.

**Pooja C. Sattigeri**  
**[01FE24MCA020]**

---
page_break
---

# ORGANIZATION PROFILE

**ArkaShine Innovations Private Limited** is a private limited company incorporated on **02 May 2021** and registered under the **Registrar of Companies (ROC), Bangalore**, with the Corporate Identification Number **(CIN) U74999KA2021PTC144988**. The company is headquartered in **Bidar, Karnataka**, with its registered office located at **H. No. 9-12-226, 11th Cross, Bhavani Rice Mill Road, Vidyanagar Colony, Bidar, Karnataka – 585403**. It is an active startup operating in the field of **Climate Technology and Agricultural Innovation**, with a vision to revolutionize farming through Artificial Intelligence (AI), Machine Learning (ML), and data-driven technologies. ArkaShine Innovations specializes in developing AI-powered portable soil testing devices and climate-smart digital solutions that help farmers make informed decisions regarding soil health, crop management, fertilizer usage, and sustainable agricultural practices.

The company is recognized as one of the pioneering organizations working on the physical, chemical, and biological aspects of soil through advanced scientific research and innovative technology. Its flagship products, such as **SoiLENZ** and **SoilSaathi**, provide rapid, accurate, and field-based soil testing, eliminating the need for conventional laboratory analysis. The organization focuses on integrating emerging technologies such as Artificial Intelligence, Internet of Things (IoT), climate intelligence, and data analytics to build intelligent agricultural solutions. In addition to soil health monitoring, the company develops platforms for carbon credit assessment, climate intelligence, sustainability reporting, Environmental, Social, and Governance (ESG) evaluation, and precision agriculture. These solutions support farmers, agricultural organizations, and other stakeholders in adopting climate-smart and environmentally sustainable farming practices. ArkaShine Innovations actively collaborates with farmers, research institutions, startups, and government organizations to promote sustainable agriculture and improve agricultural productivity.

The company regularly participates in agricultural exhibitions, farmer awareness programs, and technology demonstrations across India to educate farmers about soil health, nutrient management, and climate-resilient farming techniques. During my internship at **ArkaShine Innovations Private Limited**, I worked on the project **"ARKASHINE – AI Climate Intelligence & Carbon Credit Ecosystem Platform"**, where I gained practical experience in full-stack application development using **React Native (Expo), FastAPI, Python, TypeScript, SQLite, and Machine Learning** technologies. The internship provided valuable industry exposure and enhanced my technical, analytical, and problem-solving skills while working on real-world climate technology solutions.

---
page_break
---

# ABSTRACT

Climate change and increasing greenhouse gas emissions have highlighted the need for sustainable agricultural practices and effective carbon management. Although carbon credit initiatives encourage environmentally responsible farming by providing incentives for reducing carbon emissions, many farmers lack access to an integrated digital platform that combines climate intelligence, carbon credit estimation, sustainability assessment, and decision support in a simple and user-friendly manner.

The proposed project, **ARKASHINE – AI Climate Intelligence & Carbon Credit Ecosystem Platform**, addresses this challenge by providing a comprehensive application that enables users to estimate potential carbon credits, monitor real-time weather conditions, evaluate Environmental, Social, and Governance (ESG) performance, receive AI-based recommendations, generate sustainability reports, and analyze environmental performance through interactive dashboards. The system integrates Artificial Intelligence, Machine Learning, climate intelligence, and modern mobile technologies to support informed decision-making and promote climate-smart agricultural practices.

The application is developed using **React Native (Expo)** and **TypeScript** for the frontend, **FastAPI** and **Python** for backend services, **SQLite** for database management, and the **Random Forest Machine Learning** algorithm for carbon credit estimation and intelligent recommendations. Real-time weather information is obtained using the **OpenWeatherMap API**, enabling users to make better farming decisions based on current climatic conditions.

The developed system successfully integrates climate intelligence, carbon credit estimation, weather monitoring, ESG assessment, analytics, report generation, and assessment history within a unified platform. Experimental results demonstrate that the application provides accurate assessments, reliable performance, and an intuitive user interface across both web and Android platforms. The proposed system serves as a practical solution for promoting sustainable agriculture, improving environmental awareness, and supporting future carbon credit management initiatives.

---
page_break
---

# TABLE OF CONTENTS

1. **INTRODUCTION** ............................................................................................................... **10**
   1.1 Literature Review ................................................................................................................ 11
   1.2 Research Gap ....................................................................................................................... 12
   1.3 Challenges ............................................................................................................................12
   1.4 Objectives of the Project .......................................................................................................13
   1.5 Problem Definition ............................................................................................................... 14
2. **PROPOSED SYSTEM** ........................................................................................................ **15**
   2.1 Description of Proposed System with Block Diagram ........................................................ 15
   2.2 Description of Target Users ................................................................................................. 16
   2.3 Advantages of the Proposed System .................................................................................... 17
   2.4 Scope and Boundary of the Proposed System ...................................................................... 18
3. **SOFTWARE REQUIREMENT SPECIFICATION** ......................................................... **19**
   3.1 Overview of Software Requirement Specification .............................................................. 19
   3.2 Requirement Specifications ................................................................................................. 19
       3.2.1 Functional Requirements ..................................................................................... 20
       3.2.2 Use Case Diagram ............................................................................................... 21
       3.2.3 Use Case Descriptions ......................................................................................... 22
       3.2.4 Non-Functional Requirements .............................................................................. 24
   3.3 Software and Hardware Requirement Specifications ........................................................... 25
   3.4 Acceptance Test Plan ........................................................................................................... 26
4. **SYSTEM DESIGN** ............................................................................................................... **27**
   4.1 Architecture of the System .................................................................................................. 27
   4.2 Data Flow Diagrams ............................................................................................................ 29
       4.2.1 Level-0 DFD ........................................................................................................ 29
       4.2.2 Detailed DFD ....................................................................................................... 30
   4.3 Class Diagram ...................................................................................................................... 31
   4.4 Sequence Diagram ................................................................................................................ 32
   4.5 ER Diagram and Schema ..................................................................................................... 33
   4.6 State Transition Diagram ..................................................................................................... 34
   4.7 Data Structure Used ............................................................................................................. 35
5. **IMPLEMENTATION** ......................................................................................................... **36**
   5.1 Proposed Methodology ........................................................................................................ 36
   5.2 Modules ................................................................................................................................ 38
       5.2.1 User Profile Management .................................................................................... 39
       5.2.2 Carbon Credit Assessment ................................................................................... 39
       5.2.3 Weather Monitoring ............................................................................................ 40
       5.2.4 ESG Assessment .................................................................................................. 40
       5.2.5 AI Recommendation System ................................................................................ 40
       5.2.6 Analytics Dashboard ............................................................................................ 41
       5.2.7 Carbon Marketplace ............................................................................................ 41
       5.2.8 Report Generation ................................................................................................ 41
       5.2.9 Assessment History .............................................................................................. 41
6. **TESTING** .............................................................................................................................. **42**
   6.1 Test Plan and Test Cases ...................................................................................................... 42
7. **RESULTS AND DISCUSSION** .......................................................................................... **44**
   7.1 Results .................................................................................................................................. 44
   7.2 System Screenshots ............................................................................................................. 44
   7.3 Discussion ............................................................................................................................ 53
8. **CONCLUSION AND FUTURE SCOPE** ........................................................................... **54**
   8.1 Conclusion ........................................................................................................................... 54
   8.2 Future Scope ......................................................................................................................... 54
9. **REFERENCES** .................................................................................................................... **55**
10. **APPENDIX** ......................................................................................................................... **56**
    Appendix A: Glossary ................................................................................................................ 56
    Appendix B: Description of Technologies Used ........................................................................ 56
    Appendix C: Explanation of Tools ............................................................................................ 56

---
page_break
---

# LIST OF FIGURES

* **Figure 2.1** Block Diagram ......................................................................................................... 15
* **Figure 3.1** Use Case Diagram .................................................................................................... 21
* **Figure 4.1** System Architecture ................................................................................................. 28
* **Figure 4.2** Level-0 Data Flow Diagram ..................................................................................... 29
* **Figure 4.3** Detailed Data Flow Diagram .................................................................................... 30
* **Figure 4.4** Class Diagram .......................................................................................................... 31
* **Figure 4.5** Sequence Diagram .................................................................................................... 32
* **Figure 4.6** Entity Relationship Diagram .................................................................................... 33
* **Figure 4.7** State Transition Diagram .......................................................................................... 34
* **Figure 5.1** Proposed Methodology ............................................................................................. 37
* **Figure 7.1** Home Screen ............................................................................................................ 44
* **Figure 7.2** Dashboard ................................................................................................................. 47
* **Figure 7.3** User Profile ............................................................................................................... 48
* **Figure 7.4** Carbon Assessment .................................................................................................. 49
* **Figure 7.5** Weather Monitoring .................................................................................................. 50
* **Figure 7.6** ESG Assessment ...................................................................................................... 50
* **Figure 7.7** AI Recommendation System .................................................................................... 51
* **Figure 7.8** Analytics Dashboard ................................................................................................. 51
* **Figure 7.9** Carbon Marketplace ................................................................................................. 52
* **Figure 7.10** PDF Report ............................................................................................................. 52
* **Figure 7.11** Assessment History ................................................................................................. 53

# LIST OF TABLES

* **Table 3.1** Software Requirement Specifications ....................................................................... 25
* **Table 3.2** Hardware Requirement Specifications ...................................................................... 26
* **Table 3.3** Acceptance Test Plan ................................................................................................. 26
* **Table 4.1** Data Structure Used ................................................................................................... 35
* **Table 6.1** Test Cases .................................................................................................................. 43

---
page_break
---

# CHAPTER 1 — INTRODUCTION

Agriculture plays a vital role in ensuring food security, economic growth, and environmental sustainability. However, climate change, increasing greenhouse gas emissions, declining soil fertility, irregular weather patterns, and unsustainable farming practices have significantly affected agricultural productivity. At the same time, the demand for sustainable agriculture has increased due to global efforts to reduce carbon emissions and mitigate climate change. Farmers require intelligent digital solutions that not only improve farming practices but also help them participate in environmental sustainability initiatives.

Carbon credit mechanisms encourage farmers to adopt climate-smart agricultural practices by providing financial incentives for reducing greenhouse gas emissions and increasing carbon sequestration. Practices such as conservation agriculture, agroforestry, efficient irrigation, crop residue management, and organic farming contribute to carbon storage while improving soil health. Despite these benefits, awareness of carbon credits, Environmental, Social, and Governance (ESG) principles, and climate intelligence remains limited among many farmers because existing systems are often complex, fragmented, and primarily designed for large organizations rather than individual farmers.

To address these challenges, the proposed system has been developed as an integrated platform that combines climate intelligence, carbon credit estimation, ESG assessment, AI-based recommendations, weather monitoring, analytics, report generation, satellite-based visualization, and a demonstration carbon marketplace within a single application. The platform is developed using React Native (Expo) for the frontend, FastAPI and Python for backend services, SQLite for data management, and a Random Forest machine learning model for intelligent recommendations and carbon credit estimation. By integrating these technologies, the system enables farmers to estimate potential carbon credits, monitor environmental performance, access real-time weather information, and make informed decisions that support sustainable agriculture and climate resilience.

## 1.1 Literature Review

**[1] Lal, R., "Soil Carbon Sequestration Impacts on Global Climate Change and Food Security," Science, Vol. 304, No. 5677, pp. 1623–1627, June 2004, doi:10.1126/science.1097396.**

This paper discusses the importance of soil carbon sequestration as a strategy for mitigating climate change while improving agricultural productivity. The author explains that sustainable agricultural practices such as conservation tillage, agroforestry, and improved land management can significantly increase soil carbon storage and enhance soil fertility. The study highlights that carbon sequestration not only reduces atmospheric carbon dioxide but also improves long-term agricultural sustainability. However, the paper mainly focuses on environmental benefits and does not propose an integrated digital platform for carbon credit estimation, climate monitoring, or farmer decision support.

**[2] Paustian, K., Lehmann, J., Ogle, S., Reay, D., Robertson, G. P., & Smith, P., "Climate-Smart Soils," Nature, Vol. 532, No. 7597, pp. 49–57, 2016, doi:10.1038/nature17174.**

The authors emphasize the role of climate-smart soil management in reducing greenhouse gas emissions while improving crop productivity. The study explains that adopting sustainable farming practices can enhance soil health and increase carbon sequestration, contributing to climate change mitigation. The paper also discusses the importance of policy support and scientific monitoring. However, it does not provide a digital framework integrating Artificial Intelligence, weather intelligence, ESG assessment, or carbon credit estimation for individual farmers.

**[3] Wolfert, S., Ge, L., Verdouw, C., & Bogaardt, M. J., "Big Data in Smart Farming – A Review," Agricultural Systems, Vol. 153, pp. 69–80, 2017, doi:10.1016/j.agsy.2017.01.023.**

This review presents the application of big data, Artificial Intelligence, sensors, and cloud computing in modern agriculture. The authors discuss how data-driven technologies can improve crop monitoring, resource management, and agricultural productivity through precision farming techniques. The paper highlights the growing importance of digital agriculture but focuses primarily on data collection and farm management. It does not address carbon credit estimation, ESG evaluation, sustainability reporting, or integrated carbon marketplace functionality.

**[4] Kamilaris, A., & Prenafeta-Boldú, F. X., "Deep Learning in Agriculture: A Survey," Computers and Electronics in Agriculture, Vol. 147, pp. 70–90, 2018, doi:10.1016/j.compag.2018.02.016.**

This survey reviews the application of Artificial Intelligence and deep learning techniques in agriculture, including crop classification, disease detection, yield prediction, and environmental monitoring. The authors conclude that AI technologies significantly improve agricultural decision-making and automation. However, the study mainly concentrates on agricultural prediction models and does not integrate carbon credit management, ESG analysis, weather intelligence, or sustainability reporting within a unified platform.

**[5] Rosenstock, T. S., Lamanna, C., Chesterman, S., et al., "The Scientific Basis of Climate-Smart Agriculture: A Systematic Review Protocol," CCAFS Working Paper No. 138, CGIAR Research Program on Climate Change, Agriculture and Food Security (CCAFS), 2016.**

This study reviews climate-smart agriculture approaches that improve productivity, enhance resilience, and reduce greenhouse gas emissions. The authors emphasize that climate-smart technologies are essential for achieving sustainable agricultural development while adapting to climate change. The study highlights the need for digital tools that support farmers in implementing sustainable practices. However, it does not propose an integrated application combining carbon credit estimation, AI recommendations, ESG assessment, weather monitoring, analytics, and report generation for individual farmers.

## 1.2 Research Gap

The literature survey indicates that existing research has made significant contributions to sustainable agriculture, soil carbon sequestration, Artificial Intelligence, and precision farming. However, most studies focus on specific areas such as climate-smart agriculture, soil carbon management, or AI-based crop monitoring independently. Very few systems integrate carbon credit estimation, climate intelligence, ESG assessment, AI-driven recommendations, weather monitoring, sustainability analytics, report generation, and marketplace information into a single platform. Furthermore, many existing solutions are intended for research institutions, enterprises, or large-scale agricultural organizations rather than individual farmers. This research gap motivated the development of the proposed system, which provides a user-friendly and integrated platform for supporting sustainable agriculture and carbon credit awareness.

## 1.3 Challenges

* **I. Limited Awareness of Carbon Credit Programs:** Many farmers are unaware of carbon credit schemes, sustainable farming practices, and the process of earning carbon credits. This limits their participation in climate-smart agricultural initiatives.
* **II. Fragmented Agricultural Platforms:** Existing digital solutions often focus on a single service such as weather forecasting, precision farming, or carbon monitoring. Farmers must use multiple platforms, making agricultural management more complex.
* **III. Complex Carbon Credit Assessment:** Carbon credit estimation involves technical calculations, environmental analysis, and verification processes that are difficult for individual farmers to understand and implement.
* **IV. Lack of Integrated Climate Intelligence and ESG Assessment:** Most existing systems do not combine weather monitoring, carbon assessment, ESG evaluation, and sustainability analytics into a single platform, resulting in fragmented decision-making.
* **V. Limited AI-Based Decision Support:** Many agricultural applications provide data but lack intelligent recommendations that help farmers adopt sustainable farming practices and improve environmental performance.
* **VI. Difficulty in Monitoring Environmental Performance:** Farmers often face challenges in tracking their carbon footprint, sustainability indicators, and historical environmental performance due to the absence of integrated monitoring tools.
* **VII. Limited Access for Individual Farmers:** Most carbon credit platforms are designed for enterprises or large organizations, making them less accessible and less user-friendly for individual farmers.

## 1.4 Objectives of the Project

* **I. Develop an Integrated Climate Intelligence Platform:** To develop a user-friendly platform that integrates climate intelligence, carbon assessment, and sustainability monitoring to support climate-smart agriculture.
* **II. Estimate Carbon Credits Using AI:** To estimate potential carbon credits using Machine Learning techniques and farming data, enabling users to understand their environmental contribution.
* **III. Monitor Weather and Environmental Conditions:** To provide real-time weather information and environmental insights that assist farmers in making informed agricultural decisions.
* **IV. Evaluate ESG Performance:** To assess Environmental, Social, and Governance (ESG) indicators and present sustainability scores that encourage responsible farming practices.
* **V. Generate Intelligent Recommendations and Reports:** To provide AI-based farming recommendations and generate downloadable PDF reports for documentation and future reference.
* **VI. Visualize Agricultural Analytics:** To present carbon assessment results, ESG scores, and sustainability metrics through interactive dashboards and historical records for better decision-making.
* **VII. Develop a Responsive Cross-Platform Application:** To build a responsive application using React Native, FastAPI, Python, and SQLite that offers seamless access across mobile and web platforms.

## 1.5 Problem Definition

Agriculture is increasingly affected by climate change, declining soil fertility, irregular weather patterns, and rising greenhouse gas emissions, which have reduced agricultural productivity and environmental sustainability. Although carbon credit programs encourage farmers to adopt climate-smart agricultural practices by providing incentives for reducing carbon emissions, participation remains limited due to a lack of awareness, complex assessment procedures, and limited access to digital technologies.

Existing agricultural platforms primarily focus on individual services such as weather forecasting, crop monitoring, precision farming, or carbon assessment. As a result, farmers are required to use multiple applications to obtain complete information, making the overall process time-consuming and less efficient. In addition, many of these platforms are designed for enterprises, research organizations, or large-scale agricultural projects rather than individual farmers.

There is a need for an integrated, user-friendly platform that combines carbon credit estimation, climate intelligence, ESG assessment, weather monitoring, AI-based recommendations, analytics, and sustainability reporting within a single application. Such a platform can simplify environmental assessment, improve awareness of sustainable farming practices, support informed decision-making, and encourage greater participation in carbon credit initiatives while contributing to climate-smart agriculture.

---
page_break
---

# CHAPTER 2 — PROPOSED SYSTEM

The proposed system is an intelligent digital platform developed to support sustainable agriculture through the integration of Artificial Intelligence (AI), climate intelligence, and carbon credit management. It provides farmers with a unified solution to estimate potential carbon credits, evaluate sustainability using Environmental, Social, and Governance (ESG) metrics, monitor real-time weather conditions, receive AI-based recommendations, and analyze environmental performance.

Unlike existing solutions that focus on individual functionalities such as weather forecasting, carbon estimation, or precision farming, the proposed system integrates multiple services within a single application. Users can enter farm-related information, including land area, crop type, irrigation method, and farming practices, which are processed using a carbon assessment engine and a Random Forest Machine Learning model to estimate potential carbon credits and generate intelligent sustainability recommendations. The system also provides real-time weather information, interactive analytics dashboards, satellite-inspired vegetation visualization, assessment history, PDF report generation, and a demonstration carbon marketplace to enhance user experience and promote climate-smart agricultural practices.

The application is developed using React Native (Expo) and TypeScript for the frontend, FastAPI and Python for backend services, SQLite for data storage, and the Random Forest Machine Learning algorithm for prediction and recommendation. The modular architecture ensures scalability, maintainability, and efficient communication between system components while providing a responsive and user-friendly interface across both mobile and web platforms.

The proposed system aims to simplify carbon credit estimation and sustainability assessment by integrating essential agricultural services into a single platform. It enables farmers to make informed decisions, improve environmental performance, and increase awareness of sustainable farming practices while providing a strong foundation for future enhancements such as IoT integration, satellite-based monitoring, blockchain-supported carbon credit verification, and advanced climate analytics.

## 2.1 Description of Proposed System

The proposed system follows a three-tier architecture consisting of the Presentation Layer, Application Layer, and Data Layer. The Presentation Layer provides a user-friendly interface for farmers to access services such as carbon assessment, weather monitoring, ESG evaluation, analytics, and report generation. The Application Layer, developed using FastAPI and Python, processes user requests using business logic, carbon credit calculation, Machine Learning, and weather services. The Data Layer uses SQLite to store user profiles, assessment history, carbon assessment results, and reports. This architecture ensures efficient data management, scalability, and reliable system performance.

### Block Diagram Architecture

```
                    +------------------------------------+
                    |            Farmer / User           |
                    +------------------------------------+
                                      |
                                      v
                    +------------------------------------+
                    |    React Native (Expo) Frontend    |
                    |     Dashboard & User Interface     |
                    +------------------------------------+
                                      |
                                      | REST API (HTTP)
                                      v
                    +------------------------------------+
                    |      FastAPI Backend Services      |
                    |        Business Logic & APIs       |
                    +------------------------------------+
                     /        |           |          \   \
                    /         |           |           \\   \
                   v          v           v            v   v
            +----------+ +----------+ +--------+ +-----+ +-------+
            |  Carbon  | |    ML    | |Weather | | ESG | |Reports|
            |  Engine  | |Prediction| |  API   | |Score| |Module |
            +----------+ +----------+ +--------+ +-----+ +-------+
                   \          |           |            /   /
                    \         |           |           /   /
                     v        v           v          v   v
                    +------------------------------------+
                    |          SQLite Database           |
                    | Stores Users, Assessments, Weather |
                    +------------------------------------+
```

## 2.2 Description of Target Users

The proposed system is designed to support various stakeholders involved in sustainable agriculture, environmental management, and climate-smart farming. It provides valuable information and decision-support tools for the following categories of users:

* **I. Farmers:** Are the primary users of the system. They can estimate potential carbon credits, monitor weather conditions, evaluate ESG performance, receive AI-based farming recommendations, and generate sustainability reports to support informed agricultural decision-making.
* **II. Agricultural Consultants:** Can use the system to analyze carbon assessment results, review sustainability indicators, and provide guidance on adopting climate-smart and environmentally responsible farming practices.
* **III. Carbon Credit Organizations:** Organizations involved in carbon credit programs can utilize the platform to understand carbon sequestration potential, review assessment reports, and promote sustainable agricultural initiatives among farming communities.
* **IV. Researchers and Students:** Can use the platform as a learning and research tool to study Artificial Intelligence, climate intelligence, carbon credit estimation, ESG assessment, and sustainable agricultural technologies.
* **V. Government and Environmental Agencies:** Organizations can use the system to encourage sustainable farming practices, create awareness about carbon credit programs, and support environmental conservation and climate change mitigation initiatives.

## 2.3 Advantages of the Proposed System

The proposed system offers several advantages that support sustainable agriculture and simplify carbon credit management. The key advantages are as follows:

* **I. Integrated Platform:** The system combines carbon credit estimation, climate intelligence, ESG assessment, weather monitoring, analytics, and report generation within a single application, eliminating the need for multiple platforms.
* **II. AI-Based Decision Support:** The system provides intelligent recommendations using Machine Learning, enabling farmers to make informed decisions and adopt sustainable agricultural practices.
* **III. Real-Time Weather Monitoring:** The integration of the OpenWeatherMap API provides real-time weather information, helping farmers plan agricultural activities based on current climatic conditions.
* **IV. Sustainability Assessment:** The platform evaluates Environmental, Social, and Governance (ESG) performance and estimates potential carbon credits, promoting environmentally responsible farming practices.
* **V. Interactive Reports and Analytics:** The system generates downloadable PDF reports and visualizes assessment results through interactive dashboards, making it easier to analyze environmental performance and maintain historical records.
* **VI. User-Friendly and Scalable:** The application provides a simple, responsive interface for both mobile and web platforms. Its modular architecture allows easy maintenance and future enhancements such as IoT integration and satellite-based monitoring.

## 2.4 Scope and Boundary of the Proposed System

The proposed system focuses on providing an integrated digital platform for climate intelligence and carbon credit awareness in the agricultural sector. It enables users to estimate potential carbon credits, evaluate Environmental, Social, and Governance (ESG) performance, monitor real-time weather conditions, generate sustainability reports, and receive AI-based recommendations through a single application. The system supports climate-smart agriculture by promoting sustainable farming practices and improving environmental decision-making using Artificial Intelligence and modern digital technologies.

The boundary of the proposed system includes the following functionalities:

* **I. Farmer Profile Management:** Maintains farmer information, farm details, and user profiles for personalized assessments.
* **II. Carbon Credit and ESG Assessment:** Estimates potential carbon credits using rule-based calculations and Machine Learning while evaluating ESG performance based on sustainability indicators.
* **III. Weather Monitoring and AI Recommendations:** Provides real-time weather information using the OpenWeatherMap API and generates AI-based recommendations to support informed farming decisions.
* **IV. Analytics and Report Generation:** Displays assessment results through interactive dashboards, maintains historical records, and generates downloadable PDF reports.
* **V. Carbon Marketplace and Data Management:** Includes a demonstration carbon marketplace and stores application data securely using SQLite while supporting both web and Android platforms.

---
page_break
---

# CHAPTER 3 — SOFTWARE REQUIREMENT SPECIFICATION

## 3.1 Overview of Software Requirement Specification

The Software Requirement Specification (SRS) is a formal document that defines the functional and non-functional requirements of the proposed system. It serves as a blueprint for the design, development, testing, and maintenance of the application by clearly specifying its expected functionality, system behavior, and performance requirements. The SRS provides a common understanding of the project requirements among developers, testers, and stakeholders, ensuring that the developed system meets its intended objectives.

The proposed system is designed to provide an integrated solution for carbon credit estimation, climate intelligence, ESG assessment, AI-based recommendations, weather monitoring, analytics, and sustainability report generation. It is developed using React Native (Expo) and TypeScript for the frontend, FastAPI and Python for backend services, SQLite for database management, and a Random Forest Machine Learning model for carbon credit estimation and intelligent recommendations. This document specifies the software requirements, user interactions, functional modules, system constraints, and hardware and software requirements necessary for the successful implementation and operation of the application.

## 3.2 Requirement Specifications

The requirements of the proposed system are classified into functional and non-functional requirements. Functional requirements define the services provided by the system, while non-functional requirements describe the quality and performance characteristics expected from the application.

### 3.2.1 Functional Requirements

The major functional requirements of the proposed system are as follows:

* **FR1: User Profile Management**
  * Register and manage farmer profiles.
  * Store personal information and farm details.
  * Update profile information whenever required.
* **FR2: Carbon Credit Assessment**
  * Accept farming-related inputs from the user.
  * Calculate estimated carbon credits.
  * Display assessment results.
* **FR3: ESG Assessment**
  * Evaluate Environmental, Social, and Governance indicators.
  * Generate ESG scores based on assessment data.
* **FR4: Weather Monitoring**
  * Retrieve real-time weather information using the OpenWeatherMap API.
  * Display temperature, humidity, wind speed, and weather conditions.
* **FR5: AI Recommendation System**
  * Provide AI-based recommendations for sustainable farming practices.
  * Suggest improvements based on assessment results.
* **FR6: Analytics Dashboard**
  * Display carbon credits, ESG scores, environmental metrics, and performance indicators through charts and dashboards.
* **FR7: Carbon Marketplace**
  * Display available carbon credit projects and marketplace information.
  * Allow users to explore carbon credit opportunities.
* **FR8: Report Generation**
  * Generate downloadable PDF reports.
  * Store assessment reports for future reference.
* **FR9: Assessment History**
  * Maintain previous assessment records.
  * Allow users to review historical reports and results.

### 3.2.2 Use Case Diagram

```
                 +-------------------------------------------------+
                 |                ARKASHINE SYSTEM                 |
                 |                                                 |
                 |   +------------------+                          |
                 |   |  Login/Register  |<-------------------+     |
                 |   +------------------+                    |     |
                 |   +------------------+                    |     |
                 |   |  Manage Profile  |<-----------------+ |     |
                 |   +------------------+                  | |     |
                 |   +-------------------+                 | |     |
                 |   | Carbon Assessment |<--------------+ | |     |
                 |   +-------------------+               | | |     |
  +--------+     |   +--------------------+              | | |     |     +-----------+
  |        |     |   | Weather Monitoring |<-----------+ | | |     |     |  Backend  |
  | Farmer |---->|   +--------------------+            | | | |     |---->|  Services |
  |        |     |   |   ESG Assessment   |<---------+ | | | |     |     +-----------+
  +--------+     |   +--------------------+          | | | | |     |
                 |   +-------------------+           | | | | |     |
                 |   | AI Recommendation |<--------+ | | | | |     |
                 |   +-------------------+         | | | | |     |
                 |   |Analytics Dashboard|<------+ | | | | |     |
                 |   +-------------------+       | | | | |     |
                 |   | Carbon Marketplace|<----+ | | | | |     |
                 |   +-------------------+     | | | | |     |
                 |   |Generate PDF Report|<--+ | | | | |     |
                 |   +-------------------+   | | | | | |     |
                 |   +-------------------+   | | | | | |     |
                 |   |   View History    |<-+ | | | | | |     |
                 |   +-------------------+    | | | | | |     |
                 +----------------------------|-------|-|-----+
                                              |       |
                                              v       v
                                           +-------------+
                                           |   SQLite    |
                                           |  Database   |
                                           +-------------+
```

### 3.2.3 Use Case Descriptions

#### Use Case 1: User Profile Management
* **Use Case Name:** User Profile Management
* **Primary Actor:** Farmer
* **Objective:** Create and manage the user profile by storing personal and farm information.
* **Precondition:** The application is installed and the user has accessed the profile module.
* **Input:** Name, location, farm size, crop details, and other profile information.
* **Process:** The system validates the entered details and stores them securely in the SQLite database.
* **Output:** User profile is successfully created or updated.
* **Postcondition:** Profile information is stored and available for carbon assessment and report generation.

#### Use Case 2: Carbon Credit Assessment
* **Use Case Name:** Carbon Credit Assessment
* **Primary Actor:** Farmer
* **Objective:** Estimate carbon credits and evaluate sustainability based on farm inputs.
* **Precondition:** User profile is available and assessment details are ready.
* **Input:** Crop type, land area, farming practices, irrigation method, fertilizer usage, and other assessment parameters.
* **Process:** The system validates the inputs, performs carbon credit calculations, applies the Random Forest Machine Learning model, and generates ESG scores.
* **Output:** Estimated carbon credits, ESG score, and sustainability indicators are displayed.
* **Postcondition:** Assessment results are stored in the database and become available for analytics and report generation.

#### Use Case 3: Generate Report
* **Use Case Name:** Generate Report
* **Primary Actor:** Farmer
* **Objective:** Generate a downloadable PDF report of the completed assessment.
* **Precondition:** Carbon assessment has been successfully completed.
* **Input:** Assessment results, carbon credit values, ESG score, weather data, and user profile information.
* **Process:** The system collects the assessment data, formats it into a structured report, and generates a PDF document.
* **Output:** PDF report is successfully generated and made available for download.
* **Postcondition:** The generated report is saved in the assessment history for future reference.

### 3.2.4 Non-Functional Requirements

* **I. Performance Requirements:** The proposed system is designed to provide efficient and reliable performance. User requests, such as profile management, carbon credit estimation, and report generation, should be processed within 2–3 seconds under normal network conditions.
* **II. Safety Requirements:** The system ensures reliable operation by validating all user inputs before processing. Invalid or incomplete data should not affect carbon credit calculations or ESG assessments. Appropriate error messages are displayed.
* **III. Security Requirements:** The application is designed to protect user information and assessment data from unauthorized access or modification. User profiles and assessment records are securely stored in the SQLite database.
* **IV. Usability Requirements:** The proposed system provides a simple, intuitive, and user-friendly interface that enables users to perform various operations with minimal effort. Proportional responsive layout is maintained across web and mobile.
* **V. Other Requirements:** The system is developed using a modular architecture that supports scalability, maintainability, and future enhancements.

## 3.3 Software and Hardware Requirement Specifications

### Table 3.3.1: Software Requirements
| Software | Purpose |
| :--- | :--- |
| **Windows 10/11** | Operating System |
| **React Native (Expo)** | Frontend Development |
| **FastAPI** | Backend Development |
| **Python** | Backend Programming |
| **TypeScript** | Frontend Programming |
| **SQLite** | Database |
| **Scikit-learn** | Machine Learning |
| **Visual Studio Code** | Development Environment |
| **Postman** | API Testing |
| **Google Chrome** | Web Application Testing |

### Table 3.3.2: Hardware Requirements
| Hardware | Specification |
| :--- | :--- |
| **Processor** | Intel Core i5 or higher |
| **RAM** | Minimum 8 GB |
| **Storage** | 256 GB SSD or higher |
| **Internet Connection** | Required for Weather API |
| **Android Device** | For mobile testing using Expo Go |

## 3.4 Acceptance Test Plan

### Table 3.4.1: Acceptance Test Plan
| Test ID | Module | Expected Result | Status |
| :--- | :--- | :--- | :--- |
| **ATP-01** | User Profile | Profile should be saved successfully | Pass |
| **ATP-02** | Carbon Assessment | Carbon credits calculated correctly | Pass |
| **ATP-03** | Weather Module | Weather information displayed successfully | Pass |
| **ATP-04** | ESG Assessment | ESG score generated correctly | Pass |
| **ATP-05** | AI Recommendation | Recommendations displayed successfully | Pass |
| **ATP-06** | Analytics Dashboard | Dashboard data loaded correctly | Pass |
| **ATP-07** | Carbon Marketplace | Marketplace information displayed | Pass |
| **ATP-08** | PDF Report | PDF generated successfully | Pass |
| **ATP-09** | Assessment History | Previous assessments displayed correctly | Pass |

---
page_break
---

# CHAPTER 4 — SYSTEM DESIGN

## 4.1 Architecture of the System

The proposed system follows a three-tier architecture consisting of the Presentation Layer, Application Layer, and Data Layer. This architecture separates the user interface, business logic, and data management components, resulting in improved scalability, maintainability, and overall system performance.

* **Presentation Layer:** Developed using React Native (Expo) with TypeScript. It provides an interactive and user-friendly interface through which users can register, manage profiles, perform carbon credit assessments, view real-time weather information, monitor ESG performance, access analytics dashboards, generate PDF reports, and explore the carbon marketplace.
* **Application Layer:** Implemented using FastAPI and Python. It serves as the core processing unit of the system by handling user requests received from the frontend. This layer performs carbon credit estimation, ESG score evaluation, Machine Learning-based predictions using the Random Forest algorithm, weather data retrieval through the OpenWeatherMap API, report generation, and communication with the database using REST APIs.
* **Data Layer:** Uses SQLite to store and manage application data. It maintains user profiles, carbon assessment records, ESG scores, report history, and other application data, ensuring efficient data retrieval and secure storage.

## 4.2 Data Flow Diagrams

### 4.2.1 Level-0 DFD

```
   +----------+                Farming Inputs & Profile Details             +------------------+
   |  Farmer  | ----------------------------------------------------------> |                  |
   | (User)   | <---------------------------------------------------------- |                  |
   +----------+                    Results, Reports & Dashboards            |                  |
                                                                            |                  |
                                                                            |    ARKASHINE     |
   +----------+                   Store / Retrieve Assessment Details       |    ECOSYSTEM     |
   |  SQLite  | <---------------------------------------------------------- |     SYSTEM     |
   | Database | ----------------------------------------------------------> |                  |
   +----------+                                                             |                  |
                                                                            |                  |
   +----------+                           Get Weather Data                  |                  |
   | Weather  | <---------------------------------------------------------- |                  |
   |   API    | ----------------------------------------------------------> |                  |
   +----------+                                                             +------------------+
```

### 4.2.2 Detailed DFD (Level-1 DFD)

```
   [Farmer] --(Profile Details)--> (1. Profile Module) --(Save)--> [SQLite Database]
      |
   (Farming Data)
      |
      v
   (2. Carbon Engine) --(Calculations)--> (3. ML Prediction Module) --(Predict)--> [Random Forest Model]
      |                                              |
      |                                        (Credit Estimates)
      v                                              v
   (4. ESG Evaluation) --(ESG Score)-----> (5. Analytics Dashboard) <--(Weather Data)-- [Weather API]
      |                                              |
      +-------------------------------------->(6. PDF Report Generator) --(Save Report)--> [SQLite Database]
                                                     |
                                                     +--(Market Details)--> (7. Carbon Marketplace)
```

## 4.3 Class Diagram

```
+-----------------------------------+
|               User                |
+-----------------------------------+
| - userId: int                     |
| - name: string                    |
| - location: string                |
| - farmSize: float                 |
+-----------------------------------+
                  | 1
                  |
                  | 1..*
+-----------------------------------+
|            Assessment             |
+-----------------------------------+
| - assessmentId: int               |
| - cropType: string                |
| - carbonCredit: float             |
| - esgScore: float                 |
+-----------------------------------+
      | 1                     | 1
      |                       |
      | 1..*                  | 1..*
+-----------+           +-----------+
|  Weather  |           |  Report   |
+-----------+           +-----------+
| - temp    |           | - rptId   |
| - humidity|           | - pdfPath |
| - rainfall|           | - date    |
+-----------+           +-----------+
```

## 4.4 Sequence Diagram

```
 Farmer          Frontend (App)       FastAPI Backend        ML Model        SQLite DB
   |                   |                    |                   |                |
   |--1.Submit Inputs->|                    |                   |                |
   |                   |--2.REST request--->|                   |                |
   |                   |   (Submit Data)    |--3.Calculations-->|                |
   |                   |                    |<--4.Result--------|                |
   |                   |                    |--5.Get Weather--------------------> [Weather API]
   |                   |                    |<--6.Weather Data------------------- [Weather API]
   |                   |                    |--7.Store Results------------------>|
   |                   |                    |<--8.Confirm------------------------|
   |                   |<--9.JSON response--|                                    |
   |<--10.Render UI----|                                                         |
```

## 4.5 ER Diagram and Schema

### Entity Relationship Diagram

```
   +-------------------+             1           M             +-------------------+
   |       USER        | ------------------------------------ |    ASSESSMENT     |
   +-------------------+                                       +-------------------+
   |  UserID (PK)      |                                       |  AssessmentID (PK)|
   |  Name             |                                       |  UserID (FK)      |
   |  Location         |                                       |  CropType         |
   |  FarmSize         |                                       |  CarbonCredit     |
   +-------------------+                                       |  ESGScore         |
                                                               |  Date             |
                                                               +-------------------+
                                                                         | 1
                                                                         |
                                                                         | M
                                                               +-------------------+
                                                               |      REPORT       |
                                                               +-------------------+
                                                               |  ReportID (PK)    |
                                                               |  AssessmentID (FK)|
                                                               |  PDFPath          |
                                                               |  GeneratedDate    |
                                                               +-------------------+
```

### Database Schema

* **User Table:** Stores farmer profiles. Fields: `UserID` (INTEGER, PK), `Name` (TEXT), `Location` (TEXT), `FarmSize` (REAL).
* **Assessment Table:** Stores carbon credit calculations. Fields: `AssessmentID` (INTEGER, PK), `UserID` (INTEGER, FK), `CropType` (TEXT), `CarbonCredit` (REAL), `ESGScore` (REAL), `Date` (TEXT).
* **Report Table:** Stores links to generated compliance PDFs. Fields: `ReportID` (INTEGER, PK), `AssessmentID` (INTEGER, FK), `PDFPath` (TEXT), `GeneratedDate` (TEXT).

## 4.6 State Transition Diagram

```
[Start] -> [Home Screen] -> [User Profile] -> [Dashboard] ---> [Assessment] -> [Result] -> [Generate PDF] -> [History] -> [Exit]
                                                   |
                                                   +---> [Weather Monitoring]
```

## 4.7 Data Structure Used

* **User Profile**: JavaScript Object representation containing string identifiers and numeric area definitions.
* **Assessment Record**: SQLite table rows representing carbon metrics mapped to database types.
* **ESG Data**: Proportional arrays evaluating environmental indicators.
* **Weather Data**: JSON key-value blocks exchanged dynamically with the OpenWeatherMap REST endpoints.
* **Report Data**: Streamed binary arrays written to file directories for document sharing.

---
page_break
---

# CHAPTER 5 — IMPLEMENTATION

The implementation phase transforms the system design into a fully functional software application by integrating the various software components and technologies. The proposed system has been developed using a modular architecture to ensure scalability, maintainability, flexibility, and ease of future enhancement. This modular approach enables each functional component to perform its designated task independently while maintaining seamless communication with other modules through well-defined interfaces.

The frontend of the application is developed using React Native (Expo) with TypeScript, providing a responsive and user-friendly interface for both Android and web platforms. The backend is implemented using FastAPI, which provides RESTful APIs for handling client requests, processing business logic, and communicating with the database. SQLite serves as the database management system for storing user profiles, assessment records, ESG scores, reports, and historical information.

To improve the intelligence and accuracy of the application, real-time weather information is retrieved using the OpenWeatherMap API, while a Random Forest Machine Learning model is integrated to estimate carbon credits and generate AI-based recommendations. The integration of these technologies enables the application to provide climate intelligence, sustainability assessments, and decision support for users.

## 5.1 Proposed Methodology

The proposed system follows a modular processing methodology in which user information passes through a sequence of interconnected stages before the final assessment results are generated:

1. **User Authentication & Profile Management:** The operator registers their farm details (Name, Location, State, Crop, and Farm Size) inside `profile.tsx`.
2. **Farm Data Collection:** The user inputs agronomic details (soil health score, organic practice switch, irrigation format, fertilizer volume, and weather values) inside the wizard form in `assessment.tsx`.
3. **Data Transmission:** The React Native frontend packages the data as a JSON payload and transmits it via HTTP POST request to the FastAPI backend service.
4. **Data Validation:** The backend validates parameters to ensure all required fields are present and within valid ranges before calculating.
5. **Carbon Credit Estimation:** The calculation engine evaluates inputs using the Random Forest Machine Learning model combined with empirical formulas to yield Incentive Carbon Units (ICUs).
6. **Weather Retrieval:** The location parameter triggers the `/live-weather/{city}` endpoint, querying the OpenWeatherMap API to return local climate stats.
7. **ESG Evaluation:** Proportional weights are calculated dynamically to evaluate an overall ESG rating score.
8. **Data Storage:** The backend commits the compiled metrics to the SQLite relational database.
9. **Visualization:** Dashboards in the frontend display the credits, financial projections, environmental metrics, and recommendations.

## 5.2 Modules

### 5.2.1 Module 1: User Profile Management
Enables users to input, store, and manage personal and farm details. The profile forms the baseline for calculations.
* **Input:** Operator Name, Email, Crop Type, Farm Size, and State.
* **Process:** Async serialization and persistence of profile credentials.
* **Output:** Persistent user credentials stored locally and in the database.

### 5.2.2 Module 2: Carbon Credit Assessment
Calculates agricultural sequestration metrics by parsing crop factors, soil quality, and resource management weights.
* **Input:** Crop type, soil health rating, organic practice factor, fertilizer usage, and irrigation format.
* **Process:** Evaluates parameters using carbon calculations and ML estimates.
* **Output:** ICU credit count, annual financial projection, and CO2 offset metrics.

### 5.2.3 Module 3: Weather Monitoring
Queries current atmospheric states of the local area to assist in scheduling farming routines.
* **Input:** Geocoded state/city names.
* **Process:** Queries OpenWeatherMap REST endpoints and extracts climate parameters.
* **Output:** Local temperature, humidity, rainfall, and climate warnings.

### 5.2.4 Module 4: ESG Assessment
Evaluates sustainable resource management based on farming practices.
* **Input:** Assessment factors (irrigation, fertilizer quantity, organic farming status).
* **Process:** Computes scores based on environmental preservation parameters.
* **Output:** Proportional ESG rating score.

### 5.2.5 Module 5: AI Recommendation System
Uses the Random Forest model predictions to provide agronomic guidance.
* **Input:** Carbon credit estimates and agricultural practices.
* **Process:** Computes optimization paths for soil conservation and alternate wetting drying (AWD).
* **Output:** Detailed actionable agricultural recommendations.

### 5.2.6 Module 6: Analytics Dashboard
Displays performance metrics, NDVI canopy health metrics, and sequestration trends.
* **Input:** Historical database records and live API metrics.
* **Process:** Renders trends using interactive charts (`react-native-chart-kit`).
* **Output:** Interactive visual charts and data matrices.

### 5.2.7 Module 7: Carbon Marketplace
Displays a listing of available carbon credits and corporate offset demands.
* **Input:** Active verified carbon credit values.
* **Process:** Simulates escrow exchange transactions between farmers and carbon buyers.
* **Output:** Simulated transactions and listing entries.

### 5.2.8 Module 8: Report Generation
Compiles calculations into compliant verification documents.
* **Input:** Verified assessment results.
* **Process:** Automatically structures data grids and generates PDF documents.
* **Output:** Shareable compliance PDF reports.

### 5.2.9 Module 9: Assessment History
Maintains chronological registry logs of all past calculations.
* **Input:** Database query requests.
* **Process:** Retrieves and lists historical assessment metrics from the SQLite database.
* **Output:** Grouped list of past carbon assessment logs.

---
page_break
---

# CHAPTER 6 — TESTING

## 6.1 Test Plan and Test Cases

The testing phase verified that all functional modules operate correctly according to requirements. Predefined test cases were executed to validate user interactions, calculation routines, API integrations, and database operations.

### Table 6.1: Test Cases
| Test ID | Module | Test Description | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | User Profile | Create and update farmer profile details. | User profile saved and updated successfully. | Pass |
| **TC-02** | Carbon Assessment | Input farming metrics and run credit calculator. | Sequestration credits calculated accurately. | Pass |
| **TC-03** | Weather Monitoring | Query weather stats using location string. | Current temperature and conditions displayed. | Pass |
| **TC-04** | ESG Assessment | Generate ESG score based on organic/irrigation choices. | Overall ESG score calculated correctly. | Pass |
| **TC-05** | AI Recommendations | Generate AI agronomic advice based on crop type. | Actionable recommendations displayed. | Pass |
| **TC-06** | Analytics Dashboard | Load metrics and line charts on dashboard. | Correct graphs and trends rendered. | Pass |
| **TC-07** | Carbon Marketplace | View available carbon buyers and demand rates. | Buyer listings and prices loaded. | Pass |
| **TC-08** | PDF Report | Trigger PDF download for verified assessment. | Compliant compliance PDF generated successfully. | Pass |
| **TC-09** | Assessment History | Query past calculations from the local database. | Historical records retrieved and displayed. | Pass |

---
page_break
---

# CHAPTER 7 — RESULTS AND DISCUSSION

## 7.1 Results

The system successfully connects the React Native frontend to the FastAPI backend, utilizing SQLite for persistent records. 
* **User Profile**: Successfully holds Pooja C. Sattigeri as the active operator.
* **Calculations**: Correctly maps organic farming inputs to increase carbon units.
* **Weather**: Returns live meteorology parameters for Hubli, Karnataka.
* **Verification Documents**: Renders digital PDF certificates confirming offset credits.

## 7.2 System Screenshots Reference

The following figures illustrate the implemented screens in the application:

* **Figure 7.1 Home Screen**: Displays the welcome header "Good Morning, Pooja C Sattigeri", location "Hubli", and current weather status. Features the "Start Carbon Assessment" banner.
* **Figure 7.2 Dashboard**: Displays current climate impact stats (equivalent trees planted, CO2 offset, water saved) and status cards.
* **Figure 7.3 User Profile**: Displays farm owner information, email (pooja@mca.in), state, and average ESG scores.
* **Figure 7.4 Carbon Assessment Screen**: Displays wizard forms containing agronomic entry fields.
* **Figure 7.5 Weather Monitoring Screen**: Displays live meteorological indicators.
* **Figure 7.6 ESG Assessment Screen**: Displays sustainability indices and NDVI health canopy indicators.
* **Figure 7.7 AI Recommendation Screen**: Displays prioritized agricultural recommendations.
* **Figure 7.8 Analytics Dashboard**: Displays the line chart mapping historical offsets.
* **Figure 7.9 Carbon Marketplace**: Displays the direct peer-to-peer offset purchase system.
* **Figure 7.10 PDF Report**: Displays the downloadable verification offset certificate.
* **Figure 7.11 Assessment History Screen**: Lists chronological assessment logs.

## 7.3 Discussion

The results show that integrating machine learning models with accessible mobile forms simplifies the process of earning carbon credits. Proportional styling checks make the platform highly readable on desktop web browsers while maintaining mobile display structures. The system presents a viable solution for climate-smart agriculture and environmental verification.

---
page_break
---

# CHAPTER 8 — CONCLUSION AND FUTURE SCOPE

## 8.1 Conclusion

The project successfully designs and develops the **ARKASHINE - AI Climate Intelligence & Carbon Credit Ecosystem Platform** to support regenerative farming practices. By combining carbon assessment engines, live weather feeds, ESG ratings, and scikit-learn predictions, the platform makes carbon auditing accessible to individual farmers.

The frontend is responsive, expanding fonts and inputs dynamically on wide desktop screens while preserving mobile layout ratios. The backend functions reliably, handling requests and document downloads in under 3 seconds.

## 8.2 Future Scope

* **Official Registry Integrations**: Sync with global carbon credit registries (e.g. Verra, Gold Standard) for automated compliance token issuance.
* **Remote Sensing**: Integrate actual Sentinel/Landsat GIS APIs for remote NDVI validation of vegetation indices.
* **Multilingual support**: Include translations for regional Indian languages to improve usability among rural farming communities.
* **IoT Farm Monitoring**: Connect portable soil sensors directly to the app for automated real-time soil health score updates.

---
page_break
---

# CHAPTER 9 — REFERENCES

* **[1]** Lal, R. (2004). Soil Carbon Sequestration Impacts on Global Climate Change and Food Security. *Science*, 304(5677), pp. 1623–1627.
* **[2]** Paustian, K., et al. (2016). Climate-Smart Soils. *Nature*, 532(7597), pp. 49–57.
* **[3]** Wolfert, S., et al. (2017). Big Data in Smart Farming – A Review. *Agricultural Systems*, 153, pp. 69–80.
* **[4]** Kamilaris, A., & Prenafeta-Boldú, F. X. (2018). Deep Learning in Agriculture: A Survey. *Computers and Electronics in Agriculture*, 147, pp. 70–90.
* **[5]** Rosenstock, T. S., et al. (2016). The Scientific Basis of Climate-Smart Agriculture. *CCAFS Working Paper No. 138*.
* **[6]** FastAPI Documentation. Available: [https://fastapi.tiangolo.com](https://fastapi.tiangolo.com)
* **[7]** React Native Documentation. Available: [https://reactnative.dev](https://reactnative.dev)
* **[8]** Expo Documentation. Available: [https://docs.expo.dev](https://docs.expo.dev)
* **[9]** OpenWeather API Documentation. Available: [https://openweathermap.org/api](https://openweathermap.org/api)
* **[10]** Scikit-learn Documentation. Available: [https://scikit-learn.org](https://scikit-learn.org)

---
page_break
---

# CHAPTER 10 — APPENDIX

## A. Glossary

* **AI (Artificial Intelligence)**: Computational algorithms that learn and make decisions.
* **Carbon Credit**: A certificate representing one metric ton of carbon dioxide equivalent sequestered or prevented from entering the atmosphere.
* **ESG (Environmental, Social, and Governance)**: Standards evaluating corporate sustainability performance.
* **NDVI (Normalized Difference Vegetation Index)**: A graphical indicator analyzing remote sensing measurements to assess crop canopy density.
* **ICU (Incentive Carbon Unit)**: The proprietary platform offset token.

## B. Description of Technologies Used

* **React Native (Expo)**: Cross-platform user interface framework.
* **FastAPI**: Asynchronous Python backend framework.
* **SQLite**: Embedded SQL database engine.
* **Scikit-learn**: Python machine learning library used to implement Random Forest algorithms.

## C. Explanation of Tools

* **Visual Studio Code**: Integrated development environment.
* **Expo Go**: Sandbox testing application for mobile testing.
* **Postman**: API collection testing suite.
* **Git**: Distributed source control.
* **DB Browser for SQLite**: Relational database graphical management client.
