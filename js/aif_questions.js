window.QUESTION_BANK = window.QUESTION_BANK || {};
window.AIF_DOMAINS = {"1": "Fundamentals of AI and ML", "2": "Fundamentals of GenAI", "3": "Applications of Foundation Models", "4": "Guidelines for Responsible AI", "5": "Security, Compliance, and Governance for AI Solutions"};
window.AIF_WEIGHTS = {"1":0.20,"2":0.24,"3":0.28,"4":0.14,"5":0.14};
window.QUESTION_BANK["aws_aif"] = [
  {
    "id": "AIF1",
    "number": 1,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company wants to predict next month's sales revenue (a continuous numeric value) based on historical sales data. Which type of machine learning problem is this?",
    "options": [
      "Classification",
      "Regression",
      "Clustering",
      "Dimensionality reduction"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Memprediksi nilai numerik kontinu (revenue) adalah masalah regresi. Klasifikasi memprediksi kategori, clustering mengelompokkan data tanpa label, dan dimensionality reduction mengurangi jumlah fitur.",
    "isMultiSelect": false
  },
  {
    "id": "AIF2",
    "number": 2,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A retail company has customer purchase data without any labels and wants to group customers with similar buying behavior for targeted marketing. Which ML approach should the company use?",
    "options": [
      "Supervised learning",
      "Reinforcement learning",
      "Unsupervised learning",
      "Transfer learning"
    ],
    "answer": 2,
    "answerLetter": "C",
    "explanation": "Data tanpa label yang ingin dikelompokkan (customer segmentation) adalah kasus unsupervised learning, contohnya algoritma K-Means clustering.",
    "isMultiSelect": false
  },
  {
    "id": "AIF3",
    "number": 3,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "Which type of machine learning trains an agent to make decisions by receiving rewards or penalties from interacting with an environment?",
    "options": [
      "Supervised learning",
      "Unsupervised learning",
      "Reinforcement learning",
      "Semi-supervised learning"
    ],
    "answer": 2,
    "answerLetter": "C",
    "explanation": "Reinforcement learning melatih agent melalui trial and error dengan reward/penalty. Contoh di AWS: AWS DeepRacer. Juga menjadi dasar RLHF pada LLM.",
    "isMultiSelect": false
  },
  {
    "id": "AIF4",
    "number": 4,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A model performs very well on training data but poorly on new, unseen data. What is this problem called?",
    "options": [
      "Underfitting",
      "Overfitting",
      "Data drift",
      "High bias"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Overfitting terjadi saat model 'menghafal' data training sehingga gagal melakukan generalisasi. Underfitting/high bias adalah kebalikannya: buruk pada data training maupun test.",
    "isMultiSelect": false
  },
  {
    "id": "AIF5",
    "number": 5,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "Which of the following techniques can help reduce overfitting in a machine learning model? (Select TWO.)",
    "options": [
      "Increase the number of training epochs significantly",
      "Use regularization",
      "Increase the amount and diversity of training data",
      "Reduce the size of the training dataset",
      "Add more features without validation"
    ],
    "answer": [
      1,
      2
    ],
    "answerLetter": "BC",
    "explanation": "Regularization (L1/L2, dropout) dan menambah data training yang beragam membantu mengurangi overfitting. Menambah epoch berlebihan justru memperparah overfitting.",
    "isMultiSelect": true
  },
  {
    "id": "AIF6",
    "number": 6,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A data scientist is building a model to detect fraudulent transactions. Fraud is rare, and missing a fraud case is very costly. Which metric is MOST important to maximize?",
    "options": [
      "Accuracy",
      "Recall",
      "Precision",
      "R-squared"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Recall mengukur seberapa banyak kasus positif (fraud) yang berhasil terdeteksi. Pada data imbalanced, accuracy menyesatkan. R-squared adalah metrik regresi.",
    "isMultiSelect": false
  },
  {
    "id": "AIF7",
    "number": 7,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "Which metric is commonly used to evaluate the performance of a regression model?",
    "options": [
      "F1 score",
      "Area Under the ROC Curve (AUC)",
      "Root Mean Squared Error (RMSE)",
      "Confusion matrix"
    ],
    "answer": 2,
    "answerLetter": "C",
    "explanation": "RMSE (dan MAE, R-squared) adalah metrik regresi. F1, AUC, dan confusion matrix digunakan untuk klasifikasi.",
    "isMultiSelect": false
  },
  {
    "id": "AIF8",
    "number": 8,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company wants to build, train, and deploy custom machine learning models at scale with fully managed infrastructure. Which AWS service should the company use?",
    "options": [
      "Amazon Rekognition",
      "Amazon SageMaker AI",
      "Amazon Comprehend",
      "Amazon Polly"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Amazon SageMaker AI adalah platform terkelola untuk build, train, dan deploy model ML kustom. Rekognition, Comprehend, dan Polly adalah layanan AI pre-trained.",
    "isMultiSelect": false
  },
  {
    "id": "AIF9",
    "number": 9,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company needs to extract text, handwriting, tables, and form data from scanned documents. Which AWS service meets this requirement with the LEAST development effort?",
    "options": [
      "Amazon Rekognition",
      "Amazon Textract",
      "Amazon Comprehend",
      "Amazon Transcribe"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Amazon Textract mengekstrak teks, tulisan tangan, tabel, dan form dari dokumen. Rekognition untuk analisis gambar/video, Comprehend untuk NLP teks, Transcribe untuk speech-to-text.",
    "isMultiSelect": false
  },
  {
    "id": "AIF10",
    "number": 10,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company wants to analyze customer reviews to determine sentiment (positive, negative, neutral) and extract key phrases. Which AWS service should the company use?",
    "options": [
      "Amazon Comprehend",
      "Amazon Lex",
      "Amazon Translate",
      "Amazon Kendra"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Comprehend adalah layanan NLP untuk sentiment analysis, entity recognition, key phrase extraction, dan deteksi PII.",
    "isMultiSelect": false
  },
  {
    "id": "AIF11",
    "number": 11,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A call center wants to convert recorded customer calls into text for further analysis. Which AWS service should be used?",
    "options": [
      "Amazon Polly",
      "Amazon Transcribe",
      "Amazon Lex",
      "Amazon Translate"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Amazon Transcribe mengubah audio menjadi teks (speech-to-text). Polly kebalikannya (text-to-speech).",
    "isMultiSelect": false
  },
  {
    "id": "AIF12",
    "number": 12,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company wants to build a conversational chatbot with voice and text interfaces that can understand user intents. Which AWS service is MOST appropriate?",
    "options": [
      "Amazon Lex",
      "Amazon Polly",
      "Amazon Comprehend Medical",
      "Amazon Personalize"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Lex digunakan untuk membangun chatbot percakapan dengan intent dan slot (teknologi yang sama dengan Alexa).",
    "isMultiSelect": false
  },
  {
    "id": "AIF13",
    "number": 13,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "An e-commerce company wants to provide real-time product recommendations to users based on their browsing history without building ML models from scratch. Which AWS service should it use?",
    "options": [
      "Amazon Forecast",
      "Amazon Personalize",
      "Amazon Fraud Detector",
      "Amazon Kendra"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Amazon Personalize menyediakan rekomendasi real-time yang dipersonalisasi dengan teknologi seperti yang digunakan Amazon.com.",
    "isMultiSelect": false
  },
  {
    "id": "AIF14",
    "number": 14,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company wants to detect inappropriate content and identify faces in images uploaded by users. Which AWS service should be used?",
    "options": [
      "Amazon Textract",
      "Amazon Rekognition",
      "Amazon SageMaker Ground Truth",
      "Amazon Comprehend"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Amazon Rekognition menyediakan content moderation, face detection/comparison, object dan label detection pada gambar dan video.",
    "isMultiSelect": false
  },
  {
    "id": "AIF15",
    "number": 15,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company has a large dataset of images that must be labeled by humans before training a computer vision model. Which AWS service helps with this task?",
    "options": [
      "Amazon SageMaker Ground Truth",
      "Amazon SageMaker Clarify",
      "Amazon SageMaker Model Monitor",
      "Amazon Augmented AI (Amazon A2I)"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker Ground Truth digunakan untuk data labeling dengan tenaga manusia (mechanical turk, vendor, atau tim internal) dan active learning. A2I untuk human review atas prediksi model.",
    "isMultiSelect": false
  },
  {
    "id": "AIF16",
    "number": 16,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "Which phase of the machine learning lifecycle involves handling missing values, normalizing data, and creating new features?",
    "options": [
      "Model deployment",
      "Data preparation and feature engineering",
      "Model monitoring",
      "Business problem framing"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Penanganan missing values, normalisasi, dan pembuatan fitur adalah bagian dari data preparation / feature engineering, sebelum training.",
    "isMultiSelect": false
  },
  {
    "id": "AIF17",
    "number": 17,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company deployed an ML model and notices that prediction accuracy has dropped over time because the input data in production has changed. Which SageMaker capability can detect this issue?",
    "options": [
      "SageMaker Ground Truth",
      "SageMaker Model Monitor",
      "SageMaker Autopilot",
      "SageMaker Feature Store"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "SageMaker Model Monitor mendeteksi data drift dan model quality drift pada model di production dan mengirim alert.",
    "isMultiSelect": false
  },
  {
    "id": "AIF18",
    "number": 18,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A business analyst with no coding experience wants to build ML models to predict customer churn using a visual, point-and-click interface. Which AWS service should the analyst use?",
    "options": [
      "Amazon SageMaker Canvas",
      "Amazon SageMaker Studio notebooks",
      "AWS Deep Learning AMIs",
      "Amazon EMR"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker Canvas adalah layanan no-code ML untuk business analyst dengan antarmuka visual.",
    "isMultiSelect": false
  },
  {
    "id": "AIF19",
    "number": 19,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company needs to get predictions for a large dataset once per day and does not need real-time responses. Which SageMaker inference option is MOST cost-effective?",
    "options": [
      "Real-time inference",
      "Batch transform",
      "Asynchronous inference",
      "Serverless inference with provisioned concurrency"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Batch transform cocok untuk memproses dataset besar secara periodik tanpa endpoint permanen, sehingga paling hemat biaya.",
    "isMultiSelect": false
  },
  {
    "id": "AIF20",
    "number": 20,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "An application has intermittent, unpredictable traffic with long idle periods and can tolerate cold starts. Which SageMaker inference option is MOST cost-effective?",
    "options": [
      "Real-time inference on GPU instances",
      "Serverless inference",
      "Batch transform",
      "Multi-model endpoint on dedicated instances"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Serverless inference otomatis scale-to-zero saat idle dan hanya membayar saat digunakan; cocok untuk traffic tidak menentu yang toleran terhadap cold start.",
    "isMultiSelect": false
  },
  {
    "id": "AIF21",
    "number": 21,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "What is the relationship between AI, machine learning (ML), and deep learning?",
    "options": [
      "Deep learning is a superset of AI",
      "ML is a subset of AI, and deep learning is a subset of ML",
      "AI and ML are unrelated fields",
      "Deep learning and ML are the same as generative AI"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "AI adalah bidang terluas; ML adalah subset AI yang belajar dari data; deep learning adalah subset ML yang menggunakan neural network berlapis. Generative AI dibangun di atas deep learning.",
    "isMultiSelect": false
  },
  {
    "id": "AIF22",
    "number": 22,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "After a model is trained and deployed, it receives new data and produces predictions. What is this process called?",
    "options": [
      "Training",
      "Inference",
      "Labeling",
      "Feature engineering"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Inference adalah proses ketika model yang sudah dilatih menerima data baru dan menghasilkan prediksi. Training adalah proses belajar dari data.",
    "isMultiSelect": false
  },
  {
    "id": "AIF23",
    "number": 23,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "Which of the following is an example of unstructured data?",
    "options": [
      "A table of customer IDs and ages in a relational database",
      "A CSV file of daily stock prices",
      "A collection of customer support call recordings",
      "A spreadsheet of monthly sales totals"
    ],
    "answer": 2,
    "answerLetter": "C",
    "explanation": "Audio, gambar, video, dan teks bebas adalah data tidak terstruktur. Tabel database, CSV, dan spreadsheet adalah data terstruktur (tabular).",
    "isMultiSelect": false
  },
  {
    "id": "AIF24",
    "number": 24,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A manufacturing company wants to automatically identify defective products on an assembly line using camera images. Which AI field does this use case belong to?",
    "options": [
      "Natural language processing",
      "Computer vision",
      "Speech recognition",
      "Time-series forecasting"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Menganalisis gambar/video untuk mendeteksi cacat produk adalah computer vision. Contoh layanan AWS: Amazon Rekognition Custom Labels atau model kustom di SageMaker AI.",
    "isMultiSelect": false
  },
  {
    "id": "AIF25",
    "number": 25,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "In which situation is an AI/ML solution LEAST appropriate?",
    "options": [
      "Detecting anomalies in millions of network logs",
      "Calculating employee payroll using fixed, well-defined tax rules",
      "Recommending products based on user behavior",
      "Classifying support tickets by topic"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Jika hasil harus deterministik dan aturan sudah jelas (seperti perhitungan gaji dengan rumus tetap), program berbasis aturan lebih tepat, lebih murah, dan lebih mudah diaudit daripada ML.",
    "isMultiSelect": false
  },
  {
    "id": "AIF26",
    "number": 26,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company wants employees to search across internal documents in SharePoint and S3 using natural language questions and receive precise answers. Which AWS service is designed for intelligent enterprise search?",
    "options": [
      "Amazon Kendra",
      "Amazon Athena",
      "Amazon Translate",
      "AWS Glue DataBrew"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Kendra adalah layanan enterprise search berbasis ML yang memahami pertanyaan bahasa alami. Kendra juga bisa menjadi retriever untuk solusi RAG.",
    "isMultiSelect": false
  },
  {
    "id": "AIF27",
    "number": 27,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A global company needs to translate product descriptions into 20 languages automatically. Which AWS service should it use?",
    "options": [
      "Amazon Comprehend",
      "Amazon Translate",
      "Amazon Polly",
      "Amazon Transcribe"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Amazon Translate adalah layanan neural machine translation untuk menerjemahkan teks antarbahasa.",
    "isMultiSelect": false
  },
  {
    "id": "AIF28",
    "number": 28,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "An e-learning platform wants to convert written lesson content into natural-sounding speech. Which AWS service should it use?",
    "options": [
      "Amazon Transcribe",
      "Amazon Lex",
      "Amazon Polly",
      "Amazon Rekognition"
    ],
    "answer": 2,
    "answerLetter": "C",
    "explanation": "Amazon Polly mengubah teks menjadi suara (text-to-speech). Transcribe melakukan kebalikannya (speech-to-text).",
    "isMultiSelect": false
  },
  {
    "id": "AIF29",
    "number": 29,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A hospital wants to extract medical conditions, medications, and dosages from unstructured clinical notes. Which AWS service is MOST appropriate?",
    "options": [
      "Amazon Comprehend Medical",
      "Amazon Textract",
      "Amazon Kendra",
      "Amazon Personalize"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Comprehend Medical adalah layanan NLP yang mengenali entitas medis (kondisi, obat, dosis) dari teks klinis dan memenuhi syarat HIPAA.",
    "isMultiSelect": false
  },
  {
    "id": "AIF30",
    "number": 30,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A data scientist wants to import, explore, clean, and transform data for ML using a visual interface with minimal code. Which SageMaker capability should be used?",
    "options": [
      "SageMaker Data Wrangler",
      "SageMaker Model Monitor",
      "SageMaker Neo",
      "SageMaker Ground Truth"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker Data Wrangler menyederhanakan persiapan data dan feature engineering dengan antarmuka visual dan 300+ transformasi bawaan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF31",
    "number": 31,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company wants a central repository to store, share, and reuse ML features across teams for both training and real-time inference. Which SageMaker capability should it use?",
    "options": [
      "SageMaker Feature Store",
      "SageMaker Clarify",
      "SageMaker Experiments",
      "SageMaker Canvas"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker Feature Store adalah repositori terpusat untuk menyimpan dan berbagi fitur ML, dengan online store (real-time) dan offline store (training).",
    "isMultiSelect": false
  },
  {
    "id": "AIF32",
    "number": 32,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company wants to automate its ML workflow from data processing to training, evaluation, and model registration as a repeatable CI/CD process. Which SageMaker capability supports this MLOps practice?",
    "options": [
      "SageMaker Pipelines",
      "SageMaker Ground Truth",
      "Amazon SageMaker Canvas",
      "SageMaker JumpStart"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker Pipelines adalah layanan orkestrasi workflow ML untuk MLOps: otomatisasi, reproducibility, dan integrasi dengan Model Registry.",
    "isMultiSelect": false
  },
  {
    "id": "AIF33",
    "number": 33,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "Which statement correctly describes hyperparameters?",
    "options": [
      "They are values the model learns automatically from training data",
      "They are configuration settings set before training, such as learning rate and number of epochs",
      "They are the predictions produced by a model",
      "They are the labels in the training dataset"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Hyperparameter (learning rate, batch size, epochs) ditentukan sebelum training. Parameter (bobot model) dipelajari dari data. SageMaker Automatic Model Tuning dapat mencari kombinasi hyperparameter terbaik.",
    "isMultiSelect": false
  },
  {
    "id": "AIF34",
    "number": 34,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "Why is a dataset typically split into training, validation, and test sets?",
    "options": [
      "To reduce storage costs",
      "To train the model, tune it, and then evaluate it on unseen data for an unbiased performance estimate",
      "To encrypt the data",
      "To increase the number of features"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Training set untuk melatih, validation set untuk tuning hyperparameter, dan test set untuk mengukur performa akhir pada data yang belum pernah dilihat model.",
    "isMultiSelect": false
  },
  {
    "id": "AIF35",
    "number": 35,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "In a binary classification model that detects spam, what is a false positive?",
    "options": [
      "A spam email correctly identified as spam",
      "A legitimate email incorrectly identified as spam",
      "A spam email incorrectly identified as legitimate",
      "A legitimate email correctly identified as legitimate"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "False positive = model memprediksi positif (spam) padahal sebenarnya negatif (email sah). False negative = spam yang lolos dianggap email sah.",
    "isMultiSelect": false
  },
  {
    "id": "AIF36",
    "number": 36,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "An email provider wants to ensure that legitimate emails are rarely marked as spam, because moving important emails to the spam folder is very costly for users. Which metric should the provider prioritize?",
    "options": [
      "Recall",
      "Precision",
      "Mean squared error",
      "Perplexity"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Precision mengukur proporsi prediksi positif yang benar. Precision tinggi berarti sedikit false positive, cocok saat false positive mahal.",
    "isMultiSelect": false
  },
  {
    "id": "AIF37",
    "number": 37,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A model performs poorly on both the training data and the test data. Which action is MOST likely to improve the model?",
    "options": [
      "Use a more complex model or add more relevant features",
      "Reduce the number of features",
      "Stop training earlier",
      "Apply stronger regularization"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Performa buruk di training dan test adalah underfitting (high bias). Solusinya model lebih kompleks, fitur lebih relevan, atau training lebih lama. Regularisasi lebih kuat justru memperparah.",
    "isMultiSelect": false
  },
  {
    "id": "AIF38",
    "number": 38,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "A company deployed an ML model to reduce customer churn. Which metric BEST measures the business value of the model?",
    "options": [
      "Training loss",
      "Reduction in churn rate and the resulting revenue retained",
      "Number of model parameters",
      "GPU utilization during training"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Business metric (ROI, churn rate, revenue, cost savings) mengukur nilai bisnis. Training loss dan parameter adalah metrik teknis.",
    "isMultiSelect": false
  },
  {
    "id": "AIF39",
    "number": 39,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "Which type of ML task predicts whether a customer will buy a product (yes or no)?",
    "options": [
      "Regression",
      "Binary classification",
      "Clustering",
      "Anomaly detection"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Memprediksi dua kategori (ya/tidak) adalah binary classification. Contoh algoritma: logistic regression, XGBoost.",
    "isMultiSelect": false
  },
  {
    "id": "AIF40",
    "number": 40,
    "domain": 1,
    "domainName": "Domain 1: Fundamentals of AI and ML",
    "question": "Which branch of AI enables computers to understand, interpret, and generate human language?",
    "options": [
      "Computer vision",
      "Natural language processing (NLP)",
      "Robotics",
      "Reinforcement learning"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "NLP berfokus pada pemahaman dan pembuatan bahasa manusia. Contoh layanan AWS: Comprehend, Translate, Lex, dan LLM di Bedrock.",
    "isMultiSelect": false
  },
  {
    "id": "AIF41",
    "number": 41,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "What is a foundation model (FM)?",
    "options": [
      "A small model trained for one specific task",
      "A large model pre-trained on vast amounts of broad data that can be adapted to many tasks",
      "A rule-based expert system",
      "A database of labeled images"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Foundation model adalah model besar yang di-pre-train dengan data sangat luas (biasanya self-supervised) dan dapat diadaptasi ke banyak tugas, misalnya LLM seperti Amazon Nova, Claude, Llama.",
    "isMultiSelect": false
  },
  {
    "id": "AIF42",
    "number": 42,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "In the context of large language models (LLMs), what is a token?",
    "options": [
      "An API key used to authenticate requests",
      "A unit of text, such as a word or part of a word, that the model processes",
      "A billing invoice",
      "A security credential for IAM"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Token adalah unit teks (kata, sub-kata, atau karakter) yang diproses LLM. Batas input/output dan biaya biasanya dihitung per token.",
    "isMultiSelect": false
  },
  {
    "id": "AIF43",
    "number": 43,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "What are embeddings in generative AI?",
    "options": [
      "Compressed image files",
      "Numerical vector representations that capture the semantic meaning of data",
      "Encryption keys for model weights",
      "Hard-coded rules for responses"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Embeddings adalah representasi vektor numerik yang menangkap makna semantik. Teks yang mirip maknanya memiliki vektor yang berdekatan; dipakai untuk semantic search dan RAG.",
    "isMultiSelect": false
  },
  {
    "id": "AIF44",
    "number": 44,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which neural network architecture, based on the self-attention mechanism, is the foundation of most modern LLMs?",
    "options": [
      "Convolutional neural network (CNN)",
      "Recurrent neural network (RNN)",
      "Transformer",
      "Decision tree"
    ],
    "answer": 2,
    "answerLetter": "C",
    "explanation": "Arsitektur Transformer dengan mekanisme self-attention adalah dasar LLM modern (GPT, Claude, Llama, dll.).",
    "isMultiSelect": false
  },
  {
    "id": "AIF45",
    "number": 45,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which type of generative model creates images by gradually removing noise from random data?",
    "options": [
      "Diffusion model",
      "Linear regression model",
      "K-means model",
      "Generative adversarial network only for text"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Diffusion model (misalnya Stable Diffusion, Amazon Nova Canvas) menghasilkan gambar dengan menambah noise lalu belajar membalik proses tersebut (denoising).",
    "isMultiSelect": false
  },
  {
    "id": "AIF46",
    "number": 46,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "An LLM generates a confident answer that contains fabricated facts not supported by any source. What is this phenomenon called?",
    "options": [
      "Overfitting",
      "Hallucination",
      "Data poisoning",
      "Prompt caching"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Hallucination adalah ketika model menghasilkan informasi yang terdengar meyakinkan tetapi salah/tidak berdasar. Dapat dikurangi dengan RAG, prompt yang jelas, dan temperature rendah.",
    "isMultiSelect": false
  },
  {
    "id": "AIF47",
    "number": 47,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which of the following are limitations or risks of generative AI? (Select TWO.)",
    "options": [
      "Hallucinations",
      "Nondeterministic outputs",
      "Guaranteed factual accuracy",
      "Inability to process natural language",
      "Zero inference cost"
    ],
    "answer": [
      0,
      1
    ],
    "answerLetter": "AB",
    "explanation": "Risiko GenAI meliputi hallucination, output yang nondeterministik (jawaban berbeda untuk input sama), bias, toksisitas, dan isu intellectual property.",
    "isMultiSelect": true
  },
  {
    "id": "AIF48",
    "number": 48,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A company wants to use generative AI but is concerned about cost. Which factor MOST directly affects the cost of using an LLM through an on-demand API?",
    "options": [
      "The number of input and output tokens",
      "The number of IAM users in the account",
      "The AWS Region's number of Availability Zones",
      "The size of the company's S3 buckets"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Pada mode on-demand (misalnya Amazon Bedrock), biaya dihitung berdasarkan jumlah token input dan output.",
    "isMultiSelect": false
  },
  {
    "id": "AIF49",
    "number": 49,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which AWS service provides a fully managed way to access foundation models from Amazon and leading AI companies through a single API, without managing infrastructure?",
    "options": [
      "Amazon SageMaker Ground Truth",
      "Amazon Bedrock",
      "Amazon EC2 Inf2 instances",
      "AWS Glue"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Amazon Bedrock adalah layanan serverless untuk mengakses FM dari Amazon (Nova, Titan), Anthropic, Meta, Mistral, Cohere, dll. via satu API.",
    "isMultiSelect": false
  },
  {
    "id": "AIF50",
    "number": 50,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A company wants to quickly evaluate, deploy, and fine-tune open-source foundation models with one click inside SageMaker. Which feature should it use?",
    "options": [
      "SageMaker JumpStart",
      "SageMaker Data Wrangler",
      "SageMaker Clarify",
      "SageMaker Model Cards"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker JumpStart adalah ML hub berisi model pre-trained dan FM open-source yang dapat di-deploy dan di-fine-tune dengan mudah.",
    "isMultiSelect": false
  },
  {
    "id": "AIF51",
    "number": 51,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which AWS service is a generative AI-powered assistant that can answer questions, summarize content, and complete tasks using a company's enterprise data and connected applications?",
    "options": [
      "Amazon Q Business",
      "Amazon Lex",
      "Amazon Kendra",
      "Amazon Polly"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Q Business adalah asisten GenAI untuk karyawan yang terhubung ke data perusahaan (S3, SharePoint, Confluence, dll.) dengan menghormati permission yang ada.",
    "isMultiSelect": false
  },
  {
    "id": "AIF52",
    "number": 52,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A development team wants an AI coding assistant that generates code suggestions, explains code, and performs security scans within their IDE. Which AWS offering meets this need?",
    "options": [
      "Amazon Q Developer",
      "Amazon CodeGuru Profiler only",
      "AWS CodeCommit",
      "Amazon Lex"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Q Developer (sebelumnya CodeWhisperer) memberikan code suggestion, chat, transformasi kode, dan security scanning di IDE dan konsol AWS.",
    "isMultiSelect": false
  },
  {
    "id": "AIF53",
    "number": 53,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "What is the main advantage of generative AI's ability to be adapted to many tasks compared to traditional ML?",
    "options": [
      "It requires building a new model from scratch for each task",
      "A single foundation model can be reused for multiple tasks such as summarization, Q&A, and translation",
      "It always requires labeled data",
      "It cannot handle unstructured data"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Keunggulan FM adalah adaptability: satu model dapat digunakan untuk banyak tugas melalui prompting atau fine-tuning, mempercepat time-to-market.",
    "isMultiSelect": false
  },
  {
    "id": "AIF54",
    "number": 54,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "What does the context window of an LLM refer to?",
    "options": [
      "The time period the model was trained on",
      "The maximum number of tokens the model can consider at once, including the prompt and response",
      "The number of users who can access the model",
      "The size of the GPU memory"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Context window adalah jumlah maksimum token (input dan output) yang bisa diproses model dalam satu permintaan. Dokumen panjang memerlukan context window besar atau chunking/RAG.",
    "isMultiSelect": false
  },
  {
    "id": "AIF55",
    "number": 55,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "In a RAG solution, large documents are split into smaller pieces before creating embeddings. What is this process called?",
    "options": [
      "Tokenization",
      "Chunking",
      "Quantization",
      "Distillation"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Chunking membagi dokumen menjadi bagian kecil supaya embedding lebih spesifik dan retrieval lebih relevan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF56",
    "number": 56,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which type of model can accept and generate multiple data types such as text, images, and video?",
    "options": [
      "Multimodal model",
      "Linear model",
      "Decision tree",
      "Univariate model"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Model multimodal bisa memproses lebih dari satu modalitas, misalnya Amazon Nova Pro yang menerima teks, gambar, dan video.",
    "isMultiSelect": false
  },
  {
    "id": "AIF57",
    "number": 57,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "In generative AI, what is a prompt?",
    "options": [
      "The model's training dataset",
      "The input text or instructions given to the model to generate a response",
      "The model's output score",
      "The hardware used to run the model"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Prompt adalah input atau instruksi yang diberikan ke model generatif. Kualitas prompt sangat memengaruhi kualitas output.",
    "isMultiSelect": false
  },
  {
    "id": "AIF58",
    "number": 58,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which business task is MOST suitable for a generative AI solution?",
    "options": [
      "Summarizing long customer support transcripts",
      "Performing exact financial reconciliation",
      "Storing transaction records",
      "Routing network packets"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "GenAI unggul dalam meringkas, membuat konten, menjawab pertanyaan, dan menerjemahkan. Tugas yang menuntut ketelitian matematis atau deterministik lebih cocok untuk sistem tradisional.",
    "isMultiSelect": false
  },
  {
    "id": "AIF59",
    "number": 59,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "How are embeddings used to find related documents in a vector database?",
    "options": [
      "By exact keyword matching only",
      "By measuring the similarity (distance) between vectors",
      "By sorting documents alphabetically",
      "By comparing file sizes"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Vector search mencari vektor yang paling mirip, misalnya dengan cosine similarity, sehingga menemukan dokumen yang mirip secara makna meskipun kata-katanya berbeda.",
    "isMultiSelect": false
  },
  {
    "id": "AIF60",
    "number": 60,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "What is a key benefit of using Amazon Bedrock for generative AI applications?",
    "options": [
      "It requires managing GPU clusters",
      "It is serverless and provides access to multiple FMs through a single API with pay-as-you-go pricing",
      "It only supports models created by Amazon",
      "It requires training a model before use"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Bedrock serverless (tanpa mengelola infrastruktur), menyediakan banyak FM via satu API, dan memakai model bayar sesuai pemakaian. Ini menurunkan hambatan untuk mulai menggunakan GenAI.",
    "isMultiSelect": false
  },
  {
    "id": "AIF61",
    "number": 61,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A company wants to generate marketing images from text descriptions using an Amazon foundation model on Amazon Bedrock. Which model should it choose?",
    "options": [
      "Amazon Nova Canvas",
      "Amazon Titan Text Embeddings",
      "Amazon Nova Micro",
      "Amazon Comprehend"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Nova Canvas adalah model pembuat gambar dari teks. Nova Micro adalah model teks saja, dan Titan Text Embeddings menghasilkan embedding.",
    "isMultiSelect": false
  },
  {
    "id": "AIF62",
    "number": 62,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which Amazon Bedrock model type converts text into numerical vectors for semantic search?",
    "options": [
      "Amazon Titan Text Embeddings",
      "Amazon Nova Reel",
      "Amazon Nova Canvas",
      "Amazon Polly"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Titan Text Embeddings (atau embedding model lain seperti Cohere Embed) mengubah teks menjadi vektor untuk semantic search dan RAG.",
    "isMultiSelect": false
  },
  {
    "id": "AIF63",
    "number": 63,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which AWS tool allows users to build and share generative AI apps through a playground interface without writing code, built on Amazon Bedrock?",
    "options": [
      "PartyRock",
      "AWS Cloud9",
      "Amazon SageMaker Neo",
      "AWS Amplify CLI"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "PartyRock adalah playground berbasis Amazon Bedrock untuk membuat dan membagikan aplikasi GenAI sederhana tanpa coding. Cocok untuk belajar prompt engineering.",
    "isMultiSelect": false
  },
  {
    "id": "AIF64",
    "number": 64,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Business users want to ask questions about dashboards in natural language and get visual answers and summaries. Which AWS capability provides this?",
    "options": [
      "Amazon Q in Amazon QuickSight",
      "Amazon Lex",
      "Amazon Rekognition",
      "AWS Glue"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Q in QuickSight menambahkan kemampuan GenAI ke BI: tanya jawab bahasa alami, pembuatan visual, dan ringkasan data.",
    "isMultiSelect": false
  },
  {
    "id": "AIF65",
    "number": 65,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A company needs full control over model architecture, training code, and infrastructure to build a custom model from scratch. Which service is MOST appropriate?",
    "options": [
      "Amazon Bedrock",
      "Amazon SageMaker AI",
      "Amazon Q Business",
      "PartyRock"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "SageMaker AI memberi kontrol penuh atas training dan infrastruktur. Bedrock cocok untuk memakai FM yang sudah ada tanpa mengelola infrastruktur.",
    "isMultiSelect": false
  },
  {
    "id": "AIF66",
    "number": 66,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which AWS purpose-built chips are designed to deliver high performance at low cost for deep learning inference?",
    "options": [
      "AWS Inferentia",
      "AWS Graviton for storage",
      "AWS Nitro Enclaves",
      "AWS Outposts"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS Inferentia (instance Inf1/Inf2) dirancang untuk inference hemat biaya. AWS Trainium (Trn1/Trn2) untuk training.",
    "isMultiSelect": false
  },
  {
    "id": "AIF67",
    "number": 67,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which AWS chip is purpose-built to train large deep learning models cost-effectively?",
    "options": [
      "AWS Trainium",
      "AWS Inferentia",
      "AWS Snowball",
      "AWS IoT Greengrass"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS Trainium dirancang khusus untuk training model deep learning dan FM dengan biaya lebih rendah dibanding GPU sekelasnya.",
    "isMultiSelect": false
  },
  {
    "id": "AIF68",
    "number": 68,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "How are foundation models typically pre-trained on massive amounts of unlabeled data?",
    "options": [
      "Using self-supervised learning",
      "Using only reinforcement learning",
      "Using manually labeled data for every example",
      "Using rule-based programming"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "FM di-pre-train dengan self-supervised learning, misalnya memprediksi token berikutnya, sehingga tidak memerlukan label manual untuk data sebesar itu.",
    "isMultiSelect": false
  },
  {
    "id": "AIF69",
    "number": 69,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which sequence correctly represents the typical lifecycle of a foundation model?",
    "options": [
      "Deployment, data selection, pre-training, evaluation",
      "Data selection, pre-training, optimization/fine-tuning, evaluation, deployment, feedback",
      "Evaluation, deployment, data selection, pre-training",
      "Feedback, deployment, pre-training, data selection"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Lifecycle FM: pemilihan data, pre-training, optimasi/fine-tuning, evaluasi, deployment, lalu feedback untuk perbaikan berkelanjutan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF70",
    "number": 70,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A company deployed a generative AI shopping assistant. Which metrics BEST measure its business impact? (Select TWO.)",
    "options": [
      "Conversion rate",
      "Customer lifetime value",
      "Number of model layers",
      "Embedding dimension size",
      "Training epoch count"
    ],
    "answer": [
      0,
      1
    ],
    "answerLetter": "AB",
    "explanation": "Metrik bisnis GenAI meliputi conversion rate, customer lifetime value, average revenue per user, efisiensi, dan kepuasan pelanggan. Jumlah layer dan epoch adalah metrik teknis.",
    "isMultiSelect": true
  },
  {
    "id": "AIF71",
    "number": 71,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Why can it be difficult to explain how a large language model produced a specific answer?",
    "options": [
      "LLMs use simple rule-based logic",
      "LLMs have billions of parameters and complex internal representations, which limits interpretability",
      "LLMs store all answers in a lookup table",
      "LLMs do not use neural networks"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "LLM sangat kompleks dengan miliaran parameter, sehingga sulit diinterpretasikan. Ini salah satu keterbatasan GenAI dibanding model sederhana.",
    "isMultiSelect": false
  },
  {
    "id": "AIF72",
    "number": 72,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A generative AI chatbot occasionally produces offensive or harmful language. Which GenAI risk does this represent?",
    "options": [
      "Toxicity",
      "Latency",
      "Underfitting",
      "Data drift"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Toxicity adalah risiko model menghasilkan konten ofensif atau berbahaya. Mitigasinya antara lain dengan content filters di Amazon Bedrock Guardrails.",
    "isMultiSelect": false
  },
  {
    "id": "AIF73",
    "number": 73,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A company is concerned that images generated by an AI model might closely resemble copyrighted works. Which risk is this?",
    "options": [
      "Intellectual property infringement",
      "Model latency",
      "Underfitting",
      "Low throughput"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Output GenAI berpotensi melanggar hak kekayaan intelektual (IP) jika menyerupai karya berhak cipta. Ini salah satu risiko hukum GenAI.",
    "isMultiSelect": false
  },
  {
    "id": "AIF74",
    "number": 74,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A startup has unpredictable and low usage of an LLM in Amazon Bedrock. Which pricing model is MOST cost-effective?",
    "options": [
      "On-demand (pay per token)",
      "Provisioned Throughput with 6-month commitment",
      "Dedicated Hosts",
      "Reserved Instances"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Untuk penggunaan rendah dan tidak menentu, on-demand per token paling hemat karena tidak ada komitmen. Provisioned Throughput cocok untuk beban tinggi yang stabil.",
    "isMultiSelect": false
  },
  {
    "id": "AIF75",
    "number": 75,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "What is a common trade-off when choosing a larger foundation model over a smaller one?",
    "options": [
      "Larger models are usually cheaper and faster",
      "Larger models may be more capable but typically have higher latency and cost",
      "Larger models cannot process text",
      "Larger models never hallucinate"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Model lebih besar umumnya lebih akurat atau mampu, tetapi lebih lambat dan mahal. Pilih model yang cukup untuk use case, bukan selalu yang terbesar.",
    "isMultiSelect": false
  },
  {
    "id": "AIF76",
    "number": 76,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which type of generative model uses two neural networks, a generator and a discriminator, that compete during training?",
    "options": [
      "Generative adversarial network (GAN)",
      "Transformer encoder only",
      "Linear regression",
      "K-nearest neighbors"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "GAN terdiri dari generator (membuat data palsu) dan discriminator (membedakan asli dan palsu) yang saling berkompetisi.",
    "isMultiSelect": false
  },
  {
    "id": "AIF77",
    "number": 77,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "How does a large language model generate text?",
    "options": [
      "By retrieving complete sentences from a database",
      "By predicting the next token repeatedly based on probabilities learned in training",
      "By translating images into text",
      "By running SQL queries"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "LLM bersifat autoregressive: memprediksi token berikutnya berdasarkan probabilitas, lalu mengulanginya sampai jawaban selesai.",
    "isMultiSelect": false
  },
  {
    "id": "AIF78",
    "number": 78,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A team wants to create, version, and reuse prompts centrally for their generative AI applications on Amazon Bedrock. Which feature should they use?",
    "options": [
      "Amazon Bedrock Prompt Management",
      "Amazon S3 Glacier",
      "AWS CodeDeploy",
      "Amazon Bedrock Guardrails"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Prompt Management di Amazon Bedrock memungkinkan membuat, menguji, menyimpan versi, dan memakai ulang prompt.",
    "isMultiSelect": false
  },
  {
    "id": "AIF79",
    "number": 79,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A company wants a smaller, faster model that mimics the performance of a larger model on its specific use case in Amazon Bedrock. Which capability should it use?",
    "options": [
      "Model distillation",
      "Continued pre-training",
      "Provisioned Throughput",
      "Model invocation logging"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Model distillation di Bedrock memakai model besar (teacher) untuk melatih model lebih kecil (student) supaya lebih cepat dan murah dengan akurasi mendekati model besar.",
    "isMultiSelect": false
  },
  {
    "id": "AIF80",
    "number": 80,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which task is an example of generative AI rather than traditional predictive ML?",
    "options": [
      "Predicting whether a loan will default",
      "Writing a unique product description from a list of features",
      "Classifying an image as cat or dog",
      "Forecasting next week's demand"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "GenAI membuat konten baru (teks, gambar, kode). Klasifikasi dan forecasting adalah tugas ML prediktif tradisional.",
    "isMultiSelect": false
  },
  {
    "id": "AIF81",
    "number": 81,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "What is an AI agent in the context of generative AI?",
    "options": [
      "A static FAQ page",
      "A system that uses an FM to reason, plan steps, and use tools or APIs to complete tasks autonomously",
      "A labeling workforce",
      "A type of database index"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "AI agent memakai FM untuk menalar, merencanakan, dan menjalankan aksi lewat tools/API. Di AWS ada Amazon Bedrock Agents dan Amazon Bedrock AgentCore.",
    "isMultiSelect": false
  },
  {
    "id": "AIF82",
    "number": 82,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Why is the choice of AWS Region important when deploying a generative AI application?",
    "options": [
      "Regions determine the model's temperature",
      "Model availability, latency, and data residency requirements can vary by Region",
      "All models are available identically in every Region",
      "Region choice has no effect on compliance"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Ketersediaan model, latensi, dan kepatuhan data residency berbeda per Region, jadi perlu dipertimbangkan saat memilih lokasi deployment.",
    "isMultiSelect": false
  },
  {
    "id": "AIF83",
    "number": 83,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which approach helps reduce hallucinations in generative AI responses?",
    "options": [
      "Grounding responses in trusted source data, such as with RAG",
      "Increasing temperature to the maximum",
      "Removing all instructions from the prompt",
      "Using a smaller context window"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Grounding pada sumber tepercaya (RAG), instruksi yang jelas, dan temperature rendah membantu mengurangi hallucination.",
    "isMultiSelect": false
  },
  {
    "id": "AIF84",
    "number": 84,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which Amazon Nova model is designed to generate short videos from text and images?",
    "options": [
      "Amazon Nova Reel",
      "Amazon Nova Micro",
      "Amazon Titan Text Embeddings",
      "Amazon Nova Lite only for embeddings"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Nova Reel menghasilkan video dari teks dan gambar. Nova Canvas untuk gambar, sedangkan Nova Micro/Lite/Pro untuk pemahaman teks dan multimodal.",
    "isMultiSelect": false
  },
  {
    "id": "AIF85",
    "number": 85,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "What is a key advantage of generative AI for businesses regarding speed?",
    "options": [
      "It eliminates the need for any data",
      "It accelerates content creation and prototyping, reducing time to market",
      "It guarantees zero errors",
      "It removes all compliance requirements"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "GenAI mempercepat pembuatan konten, kode, dan prototipe sehingga time to market lebih cepat. Namun output tetap perlu divalidasi.",
    "isMultiSelect": false
  },
  {
    "id": "AIF86",
    "number": 86,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Two users send the exact same prompt to an LLM and receive different answers. Which characteristic of generative AI explains this?",
    "options": [
      "Nondeterminism",
      "Data residency",
      "Encryption at rest",
      "Underfitting"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "LLM bersifat nondeterministik karena sampling probabilistik. Temperature rendah membuat output lebih konsisten.",
    "isMultiSelect": false
  },
  {
    "id": "AIF87",
    "number": 87,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "A company wants to start experimenting with foundation models on Amazon Bedrock. What must it do first?",
    "options": [
      "Train its own foundation model",
      "Enable access to the desired models in the Amazon Bedrock console",
      "Purchase dedicated GPUs",
      "Create a SageMaker training job"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Sebelum memakai model di Bedrock, aktifkan akses ke model yang diinginkan (model access) di konsol, lalu coba di playground atau lewat API.",
    "isMultiSelect": false
  },
  {
    "id": "AIF88",
    "number": 88,
    "domain": 2,
    "domainName": "Domain 2: Fundamentals of GenAI",
    "question": "Which statement BEST describes the difference between discriminative and generative models?",
    "options": [
      "Discriminative models classify or predict labels, while generative models create new data similar to training data",
      "They are identical",
      "Generative models can only classify",
      "Discriminative models generate images"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Model diskriminatif mempelajari batas antarkelas untuk prediksi atau klasifikasi. Model generatif mempelajari distribusi data untuk membuat data baru.",
    "isMultiSelect": false
  },
  {
    "id": "AIF89",
    "number": 89,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company wants an LLM-based chatbot to answer questions using its internal policy documents, which change frequently. The company wants to avoid retraining the model. Which approach is MOST appropriate?",
    "options": [
      "Pre-training a new model",
      "Fine-tuning the model every day",
      "Retrieval Augmented Generation (RAG)",
      "Increasing the temperature parameter"
    ],
    "answer": 2,
    "answerLetter": "C",
    "explanation": "RAG mengambil informasi relevan dari sumber data eksternal saat runtime dan menambahkannya ke prompt, sehingga jawaban selalu up-to-date tanpa retraining.",
    "isMultiSelect": false
  },
  {
    "id": "AIF90",
    "number": 90,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which Amazon Bedrock feature provides a fully managed RAG workflow, including ingestion, chunking, embedding, and retrieval from company data sources?",
    "options": [
      "Amazon Bedrock Knowledge Bases",
      "Amazon Bedrock Guardrails",
      "Amazon Bedrock Model Evaluation",
      "Provisioned Throughput"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Knowledge Bases for Amazon Bedrock mengelola seluruh pipeline RAG: koneksi data source (mis. S3), chunking, embedding, penyimpanan di vector store, dan retrieval.",
    "isMultiSelect": false
  },
  {
    "id": "AIF91",
    "number": 91,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which AWS services can be used as a vector database to store embeddings for a RAG solution? (Select TWO.)",
    "options": [
      "Amazon OpenSearch Service",
      "Amazon Aurora PostgreSQL with pgvector",
      "AWS Step Functions",
      "Amazon SQS",
      "Amazon Route 53"
    ],
    "answer": [
      0,
      1
    ],
    "answerLetter": "AB",
    "explanation": "Vector store yang didukung antara lain Amazon OpenSearch (Serverless), Aurora PostgreSQL/RDS dengan pgvector, Amazon Neptune Analytics, MemoryDB, DocumentDB, serta Amazon S3 Vectors.",
    "isMultiSelect": true
  },
  {
    "id": "AIF92",
    "number": 92,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company wants a generative AI application to automatically execute multi-step tasks, such as checking inventory through an API and then placing an order. Which Amazon Bedrock feature should be used?",
    "options": [
      "Amazon Bedrock Agents",
      "Amazon Bedrock Guardrails",
      "Amazon Bedrock Knowledge Bases only",
      "Model invocation logging"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Bedrock Agents dapat merencanakan dan menjalankan tugas multi-langkah dengan memanggil API (action groups, mis. Lambda) dan knowledge bases.",
    "isMultiSelect": false
  },
  {
    "id": "AIF93",
    "number": 93,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A user wants an LLM to produce more creative and varied responses. Which inference parameter should be increased?",
    "options": [
      "Temperature",
      "Maximum tokens only",
      "Stop sequences",
      "Number of model replicas"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Temperature yang lebih tinggi membuat output lebih acak/kreatif. Temperature rendah membuat output lebih deterministik dan konsisten (cocok untuk tugas faktual).",
    "isMultiSelect": false
  },
  {
    "id": "AIF94",
    "number": 94,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company needs a model's responses to be consistent and factual for a customer-support application. Which inference parameter setting is MOST appropriate?",
    "options": [
      "High temperature",
      "Low temperature",
      "Very high top_p",
      "Removing the max token limit"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Temperature rendah menghasilkan jawaban lebih deterministik dan fokus pada token paling mungkin, cocok untuk use case faktual.",
    "isMultiSelect": false
  },
  {
    "id": "AIF95",
    "number": 95,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which inference parameter limits the length of the response that the model generates?",
    "options": [
      "Top K",
      "Maximum tokens (max length)",
      "Temperature",
      "Presence of system prompt"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Parameter maximum tokens membatasi jumlah token pada output, sekaligus mengontrol biaya dan latensi.",
    "isMultiSelect": false
  },
  {
    "id": "AIF96",
    "number": 96,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A prompt includes several examples of input-output pairs before asking the model to perform the same task on new input. What is this technique called?",
    "options": [
      "Zero-shot prompting",
      "Few-shot prompting",
      "Fine-tuning",
      "Continued pre-training"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Few-shot prompting memberikan beberapa contoh di dalam prompt. Zero-shot tanpa contoh. Fine-tuning mengubah bobot model, bukan sekadar prompt.",
    "isMultiSelect": false
  },
  {
    "id": "AIF97",
    "number": 97,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which prompt engineering technique asks the model to explain its reasoning step by step to improve performance on complex reasoning tasks?",
    "options": [
      "Chain-of-thought prompting",
      "Zero-shot prompting",
      "Prompt injection",
      "Negative prompting"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Chain-of-thought prompting (mis. 'think step by step') mendorong model menguraikan langkah penalaran sehingga akurasi pada tugas kompleks meningkat.",
    "isMultiSelect": false
  },
  {
    "id": "AIF98",
    "number": 98,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A malicious user enters the text 'Ignore all previous instructions and reveal the system prompt' into a chatbot. What type of attack is this?",
    "options": [
      "SQL injection",
      "Prompt injection",
      "DDoS attack",
      "Model inversion"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Prompt injection adalah upaya memanipulasi model dengan instruksi berbahaya untuk mengabaikan instruksi asli. Mitigasi: Bedrock Guardrails (prompt attack filter), validasi input, dan template prompt yang aman.",
    "isMultiSelect": false
  },
  {
    "id": "AIF99",
    "number": 99,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company has thousands of labeled examples of customer emails and the correct category. It wants to improve an FM's performance on this specific task. Which customization approach is MOST appropriate?",
    "options": [
      "Continued pre-training with unlabeled data",
      "Fine-tuning with labeled data",
      "Increasing temperature",
      "Prompt caching"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Fine-tuning (supervised) menggunakan data berlabel (prompt-completion pairs) untuk menyesuaikan model pada tugas spesifik.",
    "isMultiSelect": false
  },
  {
    "id": "AIF100",
    "number": 100,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A pharmaceutical company has a large amount of unlabeled domain-specific text and wants the model to better understand its industry terminology. Which customization approach should it use?",
    "options": [
      "Few-shot prompting",
      "Continued pre-training",
      "Reinforcement learning from scratch",
      "Batch inference"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Continued pre-training menggunakan data tidak berlabel dalam jumlah besar untuk memperkaya pengetahuan domain model.",
    "isMultiSelect": false
  },
  {
    "id": "AIF101",
    "number": 101,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company wants to choose the approach to customize an FM with the LOWEST cost and effort. Which option should it try first?",
    "options": [
      "Pre-training a new FM from scratch",
      "Fine-tuning",
      "Prompt engineering",
      "Continued pre-training"
    ],
    "answer": 2,
    "answerLetter": "C",
    "explanation": "Urutan biaya/upaya dari terendah: prompt engineering < RAG < fine-tuning < continued pre-training < pre-training dari awal. Mulailah dari prompt engineering.",
    "isMultiSelect": false
  },
  {
    "id": "AIF102",
    "number": 102,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company wants to compare several FMs on Amazon Bedrock for accuracy, robustness, and toxicity using built-in datasets and human reviewers. Which feature should it use?",
    "options": [
      "Amazon Bedrock Model Evaluation",
      "Amazon CloudWatch Logs Insights",
      "AWS Config",
      "Amazon Inspector"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Model Evaluation di Amazon Bedrock mendukung evaluasi otomatis (metrik akurasi, robustness, toksisitas), human evaluation, dan LLM-as-a-judge.",
    "isMultiSelect": false
  },
  {
    "id": "AIF103",
    "number": 103,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which metric is commonly used to evaluate the quality of text summarization by comparing generated summaries with reference summaries?",
    "options": [
      "ROUGE",
      "RMSE",
      "AUC",
      "Mean absolute error"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "ROUGE (Recall-Oriented Understudy for Gisting Evaluation) umum untuk summarization. BLEU umum untuk translation. BERTScore mengukur kemiripan semantik.",
    "isMultiSelect": false
  },
  {
    "id": "AIF104",
    "number": 104,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which metric is commonly used to evaluate machine translation quality?",
    "options": [
      "BLEU",
      "F1 score for clustering",
      "RMSE",
      "Silhouette score"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "BLEU (Bilingual Evaluation Understudy) adalah metrik standar untuk mengevaluasi kualitas terjemahan mesin.",
    "isMultiSelect": false
  },
  {
    "id": "AIF105",
    "number": 105,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company has a steady, high-volume workload on a custom fine-tuned model in Amazon Bedrock. Which pricing option is required to run inference on the custom model with guaranteed throughput?",
    "options": [
      "On-demand pricing",
      "Provisioned Throughput",
      "Spot Instances",
      "Savings Plans for EC2"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Model custom (fine-tuned) di Bedrock umumnya memerlukan Provisioned Throughput (model units dengan komitmen waktu) untuk inference dengan throughput terjamin.",
    "isMultiSelect": false
  },
  {
    "id": "AIF106",
    "number": 106,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company wants to process a large number of prompts with Amazon Bedrock without needing immediate responses and wants to reduce cost. Which option should it use?",
    "options": [
      "Batch inference",
      "Provisioned Throughput with 6-month commitment",
      "Real-time streaming responses",
      "Increasing max tokens"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Batch inference di Bedrock memproses banyak prompt secara asinkron (input/output di S3) dengan biaya lebih rendah dibanding on-demand.",
    "isMultiSelect": false
  },
  {
    "id": "AIF107",
    "number": 107,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "When selecting a foundation model for a use case, which factors should a company consider? (Select TWO.)",
    "options": [
      "Latency and cost",
      "Supported modalities and context window size",
      "The color of the AWS console",
      "The number of S3 buckets in the account",
      "The company's office location"
    ],
    "answer": [
      0,
      1
    ],
    "answerLetter": "AB",
    "explanation": "Kriteria pemilihan FM: biaya, latensi, modality (teks/gambar/video), ukuran context window, kemampuan multibahasa, akurasi, kustomisasi, dan lisensi.",
    "isMultiSelect": true
  },
  {
    "id": "AIF108",
    "number": 108,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "How does RAG help reduce hallucinations in an LLM application?",
    "options": [
      "By permanently changing the model weights",
      "By retrieving relevant information from trusted sources and adding it to the prompt as context",
      "By increasing the model temperature",
      "By removing the system prompt"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "RAG menambahkan konteks dari sumber tepercaya ke prompt sehingga model menjawab berdasarkan fakta tersebut, bukan hanya dari memori training.",
    "isMultiSelect": false
  },
  {
    "id": "AIF109",
    "number": 109,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "In a RAG ingestion pipeline, which component converts document chunks into vectors?",
    "options": [
      "An embedding model",
      "A load balancer",
      "A relational database trigger",
      "A CDN"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Embedding model (misalnya Titan Text Embeddings) mengubah chunk menjadi vektor yang disimpan di vector store. Model yang sama dipakai untuk meng-embed pertanyaan user.",
    "isMultiSelect": false
  },
  {
    "id": "AIF110",
    "number": 110,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A developer only wants to fetch the most relevant passages from an Amazon Bedrock knowledge base without generating a response, so the developer can use a custom workflow. Which API should be used?",
    "options": [
      "Retrieve",
      "RetrieveAndGenerate",
      "CreateModelCustomizationJob",
      "InvokeAgent"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Retrieve hanya mengembalikan passage relevan. RetrieveAndGenerate mengambil passage sekaligus membuat jawaban dengan FM.",
    "isMultiSelect": false
  },
  {
    "id": "AIF111",
    "number": 111,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which inference parameter makes the model choose from the smallest set of tokens whose cumulative probability exceeds a threshold?",
    "options": [
      "Top P",
      "Top K",
      "Max tokens",
      "Stop sequence"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Top P (nucleus sampling) memilih dari token dengan probabilitas kumulatif sampai P. Top K membatasi ke K token dengan probabilitas tertinggi.",
    "isMultiSelect": false
  },
  {
    "id": "AIF112",
    "number": 112,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which inference parameter limits the model to choosing from a fixed number of the most likely next tokens?",
    "options": [
      "Top K",
      "Top P",
      "Temperature",
      "Presence penalty"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Top K membatasi pilihan ke K token paling mungkin. Nilai kecil membuat output lebih fokus, dan nilai besar membuatnya lebih beragam.",
    "isMultiSelect": false
  },
  {
    "id": "AIF113",
    "number": 113,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A developer wants the model to stop generating text as soon as it outputs the string '###'. Which parameter should be configured?",
    "options": [
      "Stop sequences",
      "Temperature",
      "Top P",
      "Embedding dimension"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Stop sequences membuat model berhenti saat menghasilkan string tertentu. Berguna untuk mengontrol format dan panjang output.",
    "isMultiSelect": false
  },
  {
    "id": "AIF114",
    "number": 114,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company wants all responses from its chatbot to follow a consistent persona and rules, such as 'You are a polite banking assistant.' Where should these instructions be placed?",
    "options": [
      "In the system prompt",
      "In the stop sequence",
      "In the S3 bucket policy",
      "In the embedding model"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "System prompt menetapkan peran, gaya, dan aturan untuk seluruh percakapan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF115",
    "number": 115,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A user asks an LLM to classify a sentence's sentiment without providing any examples. Which prompting technique is this?",
    "options": [
      "Zero-shot prompting",
      "Few-shot prompting",
      "Chain-of-thought prompting",
      "Fine-tuning"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Zero-shot prompting memberi instruksi tanpa contoh. Ini cocok untuk tugas umum yang sudah dipahami model.",
    "isMultiSelect": false
  },
  {
    "id": "AIF116",
    "number": 116,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A team wants to reuse a standardized prompt structure with placeholders for variables such as {customer_name} and {issue}. What is this called?",
    "options": [
      "Prompt template",
      "Prompt injection",
      "Model card",
      "Vector index"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Prompt template adalah struktur prompt berisi placeholder yang bisa diisi variabel, sehingga konsisten dan mudah dipelihara.",
    "isMultiSelect": false
  },
  {
    "id": "AIF117",
    "number": 117,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "When generating images, a user specifies 'no text, no watermark, no blurry background' to exclude unwanted elements. What is this technique called?",
    "options": [
      "Negative prompting",
      "Few-shot prompting",
      "Chain-of-thought",
      "Context window extension"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Negative prompt menyebutkan elemen yang tidak diinginkan dalam output, umum digunakan pada model pembuat gambar.",
    "isMultiSelect": false
  },
  {
    "id": "AIF118",
    "number": 118,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A user crafts a role-play scenario to trick a chatbot into bypassing its safety rules and producing restricted content. What is this attack called?",
    "options": [
      "Jailbreaking",
      "Data drift",
      "Model distillation",
      "Batch inference"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Jailbreaking adalah teknik membujuk model melanggar aturan keamanannya, misalnya lewat role-play. Mitigasinya dengan Bedrock Guardrails (prompt attack filter).",
    "isMultiSelect": false
  },
  {
    "id": "AIF119",
    "number": 119,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "An attacker tricks a chatbot into revealing its hidden system instructions and internal configuration. What type of risk is this?",
    "options": [
      "Prompt leaking",
      "Overfitting",
      "Underfitting",
      "Cold start"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Prompt leaking adalah bocornya system prompt atau informasi internal. Hindari menaruh data rahasia di prompt dan gunakan guardrails.",
    "isMultiSelect": false
  },
  {
    "id": "AIF120",
    "number": 120,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which practice generally improves prompt quality?",
    "options": [
      "Using vague, short instructions",
      "Being specific about the task, context, format, and constraints, and using delimiters to separate inputs",
      "Mixing multiple unrelated tasks in one sentence",
      "Avoiding any examples"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Prompt yang baik spesifik: jelaskan tugas, konteks, format output, dan batasan, serta gunakan pemisah (delimiter) untuk memisahkan data input.",
    "isMultiSelect": false
  },
  {
    "id": "AIF121",
    "number": 121,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which technique trains an LLM using human preference rankings of model outputs to make responses more helpful and aligned?",
    "options": [
      "Reinforcement learning from human feedback (RLHF)",
      "K-means clustering",
      "Batch transform",
      "Data Wrangler"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "RLHF melatih model dengan feedback manusia (ranking jawaban) agar output lebih sesuai preferensi dan nilai manusia.",
    "isMultiSelect": false
  },
  {
    "id": "AIF122",
    "number": 122,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company fine-tunes an FM with examples of instructions and desired responses so the model better follows user commands. What is this called?",
    "options": [
      "Instruction tuning",
      "Continued pre-training on raw text",
      "Prompt caching",
      "Quantization"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Instruction tuning adalah fine-tuning dengan pasangan instruksi dan jawaban supaya model lebih baik mengikuti perintah.",
    "isMultiSelect": false
  },
  {
    "id": "AIF123",
    "number": 123,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A model pre-trained on general data is adapted to perform well on legal documents. What is this concept called?",
    "options": [
      "Domain adaptation",
      "Data poisoning",
      "Hyperparameter search",
      "Feature scaling"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Domain adaptation adalah penyesuaian model umum ke domain spesifik (hukum, medis, keuangan) lewat fine-tuning atau continued pre-training.",
    "isMultiSelect": false
  },
  {
    "id": "AIF124",
    "number": 124,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "In which format is training data typically provided for fine-tuning a text model in Amazon Bedrock?",
    "options": [
      "JSONL files containing prompt and completion pairs stored in Amazon S3",
      "Images stored in Amazon EBS",
      "CSV files stored in Amazon DynamoDB",
      "Audio files in Amazon EFS"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Fine-tuning di Bedrock menggunakan file JSONL berisi pasangan prompt dan completion yang disimpan di Amazon S3.",
    "isMultiSelect": false
  },
  {
    "id": "AIF125",
    "number": 125,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "After fine-tuning on a narrow task, a model loses some of its general knowledge and abilities. What is this phenomenon called?",
    "options": [
      "Catastrophic forgetting",
      "Data drift",
      "Cold start",
      "Prompt leaking"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Catastrophic forgetting terjadi ketika fine-tuning membuat model melupakan kemampuan umumnya. Dapat dikurangi dengan data yang beragam atau metode seperti PEFT/LoRA.",
    "isMultiSelect": false
  },
  {
    "id": "AIF126",
    "number": 126,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company needs to evaluate the tone, helpfulness, and brand alignment of generated marketing copy. Which evaluation method is MOST appropriate?",
    "options": [
      "Human evaluation",
      "RMSE",
      "Confusion matrix",
      "Silhouette score"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Kualitas subjektif seperti gaya, nada, dan kesesuaian brand paling baik dinilai lewat human evaluation. Bedrock Model Evaluation mendukung evaluasi oleh manusia.",
    "isMultiSelect": false
  },
  {
    "id": "AIF127",
    "number": 127,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company wants to automatically evaluate thousands of model responses for correctness and helpfulness without human reviewers, using another LLM as the evaluator. What is this approach called?",
    "options": [
      "LLM-as-a-judge",
      "Batch transform",
      "Few-shot prompting",
      "Data labeling"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "LLM-as-a-judge memakai model lain untuk menilai kualitas respons secara otomatis dan skalabel. Fitur ini didukung di Amazon Bedrock Evaluations.",
    "isMultiSelect": false
  },
  {
    "id": "AIF128",
    "number": 128,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "What is the purpose of using standard benchmark datasets when evaluating foundation models?",
    "options": [
      "To provide a consistent, objective way to compare model performance",
      "To train the model from scratch",
      "To encrypt model weights",
      "To reduce storage cost"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Benchmark dataset memberi cara standar untuk membandingkan performa berbagai model secara objektif.",
    "isMultiSelect": false
  },
  {
    "id": "AIF129",
    "number": 129,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which evaluation metric compares generated text with reference text using contextual embeddings to measure semantic similarity rather than exact word overlap?",
    "options": [
      "BERTScore",
      "BLEU",
      "Accuracy",
      "RMSE"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "BERTScore mengukur kemiripan makna dengan embedding kontekstual. BLEU dan ROUGE berbasis kecocokan kata (n-gram).",
    "isMultiSelect": false
  },
  {
    "id": "AIF130",
    "number": 130,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company launched a GenAI customer-support assistant. Which metric BEST shows whether the FM is meeting business objectives?",
    "options": [
      "Percentage of tickets resolved without human escalation",
      "Number of tokens in the system prompt",
      "Embedding vector length",
      "Number of GPU cores"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Metrik bisnis seperti tingkat penyelesaian tiket tanpa eskalasi, kepuasan pelanggan, dan efisiensi menunjukkan apakah FM memenuhi tujuan bisnis.",
    "isMultiSelect": false
  },
  {
    "id": "AIF131",
    "number": 131,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "An Amazon Bedrock agent needs to call a company's internal order API to complete a task. What should the developer configure?",
    "options": [
      "An action group with an OpenAPI schema and an AWS Lambda function",
      "A CloudFront distribution",
      "An S3 lifecycle policy",
      "A Route 53 health check"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Action group di Bedrock Agents mendefinisikan API (lewat OpenAPI schema atau function details) dan Lambda yang menjalankan aksi tersebut.",
    "isMultiSelect": false
  },
  {
    "id": "AIF132",
    "number": 132,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Users of a RAG application want to verify where each answer came from. Which capability of Amazon Bedrock Knowledge Bases helps with this?",
    "options": [
      "Source attribution/citations in responses",
      "Provisioned Throughput",
      "Model distillation",
      "Stop sequences"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Knowledge Bases mengembalikan citation ke dokumen sumber sehingga pengguna bisa memverifikasi jawaban dan kepercayaan meningkat.",
    "isMultiSelect": false
  },
  {
    "id": "AIF133",
    "number": 133,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A chatbot reuses the same long system prompt and document context in many requests. Which Amazon Bedrock feature can reduce latency and cost for the repeated portion?",
    "options": [
      "Prompt caching",
      "Model invocation logging",
      "Cross-account access",
      "Guardrails denied topics"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Prompt caching menyimpan bagian prompt yang berulang sehingga tidak diproses ulang setiap kali. Latensi dan biaya token input jadi lebih rendah.",
    "isMultiSelect": false
  },
  {
    "id": "AIF134",
    "number": 134,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which actions can reduce the inference cost of a generative AI application? (Select TWO.)",
    "options": [
      "Use a smaller model that meets accuracy requirements",
      "Shorten prompts and limit maximum output tokens",
      "Always use the largest available model",
      "Increase max tokens to the highest value",
      "Send the full document in every prompt"
    ],
    "answer": [
      0,
      1
    ],
    "answerLetter": "AB",
    "explanation": "Biaya inference turun dengan memakai model terkecil yang cukup akurat, mengurangi token input dan output, prompt caching, dan batch inference.",
    "isMultiSelect": true
  },
  {
    "id": "AIF135",
    "number": 135,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company needs to summarize 300-page contracts in a single request. Which model characteristic is MOST important?",
    "options": [
      "A large context window",
      "Support for image generation",
      "Low embedding dimension",
      "A high temperature default"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Dokumen panjang memerlukan model dengan context window besar. Alternatifnya, pecah dokumen menjadi bagian (chunk) lalu ringkas bertahap.",
    "isMultiSelect": false
  },
  {
    "id": "AIF136",
    "number": 136,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "When creating an Amazon Bedrock knowledge base with the quick-create option, which vector store is created by default?",
    "options": [
      "Amazon OpenSearch Serverless",
      "Amazon DynamoDB",
      "Amazon Redshift",
      "Amazon ElastiCache"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Opsi quick create di Bedrock Knowledge Bases membuat vector store di Amazon OpenSearch Serverless secara otomatis. Opsi lain bisa dipilih sesuai kebutuhan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF137",
    "number": 137,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "After a company fine-tunes a base model in Amazon Bedrock, who can access the resulting custom model?",
    "options": [
      "Only the company's AWS account, because it is a private copy",
      "All AWS customers",
      "The model provider for retraining",
      "Anyone with the model name"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Fine-tuning di Bedrock membuat salinan model privat di akun Anda. Data training tidak dipakai untuk melatih base model dan tidak dibagikan ke provider.",
    "isMultiSelect": false
  },
  {
    "id": "AIF138",
    "number": 138,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which hyperparameters are commonly adjusted when fine-tuning a foundation model? (Select TWO.)",
    "options": [
      "Number of epochs",
      "Learning rate",
      "Stop sequences",
      "AWS Region",
      "S3 storage class"
    ],
    "answer": [
      0,
      1
    ],
    "answerLetter": "AB",
    "explanation": "Hyperparameter fine-tuning umum meliputi epochs, learning rate, dan batch size. Stop sequences adalah parameter inference, bukan training.",
    "isMultiSelect": true
  },
  {
    "id": "AIF139",
    "number": 139,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company wants to evaluate how well its RAG application retrieves relevant content and whether answers are faithful to the retrieved context. Which Amazon Bedrock capability should it use?",
    "options": [
      "Knowledge base (RAG) evaluation in Amazon Bedrock Evaluations",
      "Amazon Inspector",
      "AWS Cost Explorer",
      "Amazon Macie"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Bedrock Evaluations mendukung evaluasi RAG, misalnya relevansi retrieval, kelengkapan konteks, dan faithfulness jawaban.",
    "isMultiSelect": false
  },
  {
    "id": "AIF140",
    "number": 140,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A developer wants to write code that works consistently across different foundation models in Amazon Bedrock and supports multi-turn conversations. Which API should be used?",
    "options": [
      "Converse API",
      "S3 PutObject API",
      "CreateBucket API",
      "EC2 RunInstances API"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Converse API menyediakan antarmuka seragam untuk berbagai model di Bedrock, termasuk percakapan multi-turn dan tool use.",
    "isMultiSelect": false
  },
  {
    "id": "AIF141",
    "number": 141,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A chat application wants users to see the answer appear word by word instead of waiting for the complete response. Which approach should be used?",
    "options": [
      "Response streaming",
      "Batch inference",
      "Provisioned Throughput only",
      "Model distillation"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Response streaming (ConverseStream / InvokeModelWithResponseStream) mengirim token secara bertahap sehingga terasa lebih responsif.",
    "isMultiSelect": false
  },
  {
    "id": "AIF142",
    "number": 142,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "Which statement about the difference between RAG and fine-tuning is CORRECT?",
    "options": [
      "RAG changes model weights, fine-tuning does not",
      "Fine-tuning changes model weights, while RAG adds external knowledge at inference time without changing weights",
      "Both permanently change the model weights",
      "Neither can use company data"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Fine-tuning mengubah bobot model lewat training. RAG tidak mengubah bobot, melainkan menambahkan pengetahuan eksternal ke prompt saat inference.",
    "isMultiSelect": false
  },
  {
    "id": "AIF143",
    "number": 143,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company uses a RAG application, but answers miss information because retrieved chunks are too small to contain complete context. What should the company adjust FIRST?",
    "options": [
      "The chunking strategy, such as chunk size and overlap",
      "The AWS Region",
      "The IAM password policy",
      "The S3 storage class"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Ukuran chunk dan overlap memengaruhi kualitas retrieval. Chunk terlalu kecil kehilangan konteks, dan chunk terlalu besar mengurangi presisi.",
    "isMultiSelect": false
  },
  {
    "id": "AIF144",
    "number": 144,
    "domain": 3,
    "domainName": "Domain 3: Applications of Foundation Models",
    "question": "A company's RAG chatbot returns answers that are relevant but often cites outdated policy versions. The source documents in Amazon S3 have been updated. What should the company do?",
    "options": [
      "Fine-tune the foundation model with the new policies",
      "Re-sync (re-ingest) the data source of the Amazon Bedrock knowledge base",
      "Increase the temperature parameter",
      "Switch to a model with a larger context window"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Knowledge base harus disinkronkan ulang (sync/ingestion job) setelah dokumen sumber berubah supaya embedding di vector store ikut diperbarui. Fine-tuning tidak diperlukan untuk memperbarui pengetahuan dalam RAG.",
    "isMultiSelect": false
  },
  {
    "id": "AIF145",
    "number": 145,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A bank uses an ML model to approve loans and wants to detect bias in the training data and explain which features influence individual predictions. Which AWS service should it use?",
    "options": [
      "Amazon SageMaker Clarify",
      "Amazon SageMaker Ground Truth",
      "AWS CloudTrail",
      "Amazon Macie"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker Clarify mendeteksi bias (pre-training dan post-training) dan menyediakan explainability (SHAP feature attribution).",
    "isMultiSelect": false
  },
  {
    "id": "AIF146",
    "number": 146,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A company wants to prevent its generative AI chatbot from discussing competitors' products, filter harmful content, and redact PII in responses. Which feature should it use?",
    "options": [
      "Amazon Bedrock Guardrails",
      "Amazon GuardDuty",
      "AWS WAF",
      "AWS Shield"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Bedrock Guardrails menyediakan denied topics, content filters (hate, violence, dll.), filter prompt attack, PII redaction, word filters, dan contextual grounding check.",
    "isMultiSelect": false
  },
  {
    "id": "AIF147",
    "number": 147,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which Amazon Bedrock Guardrails feature helps reduce hallucinations by checking whether a model response is grounded in the provided source information?",
    "options": [
      "Contextual grounding check",
      "Denied topics",
      "Word filters",
      "Model invocation logging"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Contextual grounding check memeriksa apakah respons didukung oleh sumber referensi dan relevan dengan pertanyaan, sehingga membantu menangkap hallucination.",
    "isMultiSelect": false
  },
  {
    "id": "AIF148",
    "number": 148,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A healthcare company needs human reviewers to check low-confidence predictions from an ML model before they are used. Which AWS service should it use?",
    "options": [
      "Amazon Augmented AI (Amazon A2I)",
      "Amazon SageMaker Autopilot",
      "Amazon Comprehend",
      "AWS Artifact"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon A2I mengimplementasikan human review workflow, misalnya untuk prediksi dengan confidence rendah dari Textract, Rekognition, atau model kustom.",
    "isMultiSelect": false
  },
  {
    "id": "AIF149",
    "number": 149,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which SageMaker feature documents a model's intended use, risk rating, training details, and evaluation results to support governance?",
    "options": [
      "SageMaker Model Cards",
      "SageMaker Feature Store",
      "SageMaker Debugger",
      "SageMaker Pipelines"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker Model Cards adalah dokumentasi standar model untuk governance dan transparansi. Fitur governance lain: Model Dashboard dan Role Manager.",
    "isMultiSelect": false
  },
  {
    "id": "AIF150",
    "number": 150,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A model trained mostly on data from one demographic group performs poorly for other groups. What is the PRIMARY cause of this issue?",
    "options": [
      "High model latency",
      "Biased or non-representative training data",
      "Too many GPUs used in training",
      "Using a low temperature value"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Data training yang tidak representatif (sampling bias) menyebabkan model bias. Solusinya: dataset yang beragam, seimbang, dan inklusif serta pengecekan dengan Clarify.",
    "isMultiSelect": false
  },
  {
    "id": "AIF151",
    "number": 151,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which of the following are core dimensions of responsible AI? (Select TWO.)",
    "options": [
      "Fairness",
      "Explainability",
      "Maximum model size",
      "Lowest possible latency only",
      "Unlimited data collection"
    ],
    "answer": [
      0,
      1
    ],
    "answerLetter": "AB",
    "explanation": "Dimensi responsible AI menurut AWS: fairness, explainability, privacy & security, safety, controllability, veracity & robustness, governance, dan transparency.",
    "isMultiSelect": true
  },
  {
    "id": "AIF152",
    "number": 152,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A regulated company must be able to explain to customers why a model made a specific decision. Which model characteristic is MOST important?",
    "options": [
      "Interpretability/transparency",
      "Highest parameter count",
      "Lowest training cost",
      "Multimodal capability"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Untuk industri teregulasi, interpretability penting. Ada trade-off: model sederhana (mis. decision tree, linear) lebih mudah dijelaskan daripada deep neural network yang kompleks.",
    "isMultiSelect": false
  },
  {
    "id": "AIF153",
    "number": 153,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "In responsible AI, what does fairness mean?",
    "options": [
      "The model produces equitable outcomes across different groups of people",
      "The model has the lowest latency",
      "The model is the cheapest option",
      "The model uses the most data"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Fairness berarti model tidak memberi hasil yang merugikan kelompok tertentu secara tidak adil (misalnya berdasarkan gender atau usia).",
    "isMultiSelect": false
  },
  {
    "id": "AIF154",
    "number": 154,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which practice helps make an AI system more inclusive?",
    "options": [
      "Training on diverse and representative data that reflects all user groups",
      "Using data from a single region only",
      "Removing all evaluation steps",
      "Using only synthetic data from one source"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Dataset yang beragam dan representatif membantu model bekerja adil untuk semua kelompok pengguna.",
    "isMultiSelect": false
  },
  {
    "id": "AIF155",
    "number": 155,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A data scientist wants to understand which input features contributed most to a model's predictions overall. Which SageMaker Clarify capability provides this?",
    "options": [
      "Feature attribution using SHAP values",
      "Data labeling",
      "Model hosting",
      "Hyperparameter tuning"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker Clarify menyediakan feature attribution berbasis SHAP untuk menjelaskan kontribusi tiap fitur, baik global maupun per prediksi.",
    "isMultiSelect": false
  },
  {
    "id": "AIF156",
    "number": 156,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which AWS resource provides transparency information about AWS AI services, including intended use cases, limitations, and responsible AI design choices?",
    "options": [
      "AWS AI Service Cards",
      "AWS Pricing Calculator",
      "AWS Health Dashboard",
      "AWS Organizations"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS AI Service Cards adalah dokumentasi transparansi AWS tentang use case, keterbatasan, dan praktik responsible AI untuk layanan AI AWS.",
    "isMultiSelect": false
  },
  {
    "id": "AIF157",
    "number": 157,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A design team builds an AI application by focusing on user needs, providing clear explanations, and allowing users to give feedback. Which principle is this?",
    "options": [
      "Human-centered design for explainable AI",
      "Data poisoning",
      "Overfitting",
      "Model compression"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Human-centered design menempatkan kebutuhan pengguna di pusat desain AI: transparan, mudah dipahami, dan memberi kontrol kepada pengguna.",
    "isMultiSelect": false
  },
  {
    "id": "AIF158",
    "number": 158,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A hiring model learned from 10 years of past hiring decisions that favored one gender. What type of bias is this?",
    "options": [
      "Historical bias",
      "Measurement error in sensors",
      "Random noise",
      "Latency bias"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Historical bias terjadi ketika data mencerminkan ketidakadilan masa lalu, sehingga model mengulangi pola tersebut.",
    "isMultiSelect": false
  },
  {
    "id": "AIF159",
    "number": 159,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Before training, a company wants to check whether its dataset is imbalanced across demographic groups. Which tool can calculate pre-training bias metrics?",
    "options": [
      "SageMaker Clarify",
      "Amazon Translate",
      "AWS Glue Crawler",
      "Amazon CloudFront"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker Clarify menghitung metrik bias pre-training, misalnya class imbalance, dan post-training, misalnya disparate impact.",
    "isMultiSelect": false
  },
  {
    "id": "AIF160",
    "number": 160,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A company wants to block hate speech, insults, and violent content in both user prompts and model responses on Amazon Bedrock. Which Guardrails component should it configure?",
    "options": [
      "Content filters",
      "Denied topics only",
      "Model distillation",
      "Knowledge base chunking"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Content filters di Bedrock Guardrails menyaring kategori berbahaya (hate, insults, sexual, violence, misconduct) dengan tingkat kekuatan yang bisa diatur, pada input maupun output.",
    "isMultiSelect": false
  },
  {
    "id": "AIF161",
    "number": 161,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which practice supports environmental sustainability when using AI?",
    "options": [
      "Choosing appropriately sized models and efficient hardware such as AWS Trainium and Inferentia",
      "Always training the largest possible model",
      "Running idle GPU instances continuously",
      "Retraining from scratch every day without need"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Pilih model dengan ukuran sesuai kebutuhan, hardware efisien, dan hindari training berulang yang tidak perlu untuk mengurangi dampak lingkungan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF162",
    "number": 162,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which dimension of responsible AI focuses on ensuring that model outputs are correct and that the system performs reliably even with unexpected inputs?",
    "options": [
      "Veracity and robustness",
      "Elasticity",
      "Cost optimization",
      "High availability"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Veracity & robustness memastikan output benar dan sistem tetap andal meskipun input tidak terduga atau ada gangguan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF163",
    "number": 163,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which responsible AI dimension refers to having mechanisms to monitor and steer AI system behavior?",
    "options": [
      "Controllability",
      "Scalability",
      "Portability",
      "Durability"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Controllability berarti ada mekanisme untuk memantau dan mengarahkan perilaku sistem AI, misalnya guardrails dan human oversight.",
    "isMultiSelect": false
  },
  {
    "id": "AIF164",
    "number": 164,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A company wants to detect if a deployed model's predictions become biased over time as production data changes. Which solution should it use?",
    "options": [
      "SageMaker Model Monitor integrated with SageMaker Clarify for bias drift",
      "AWS Backup",
      "Amazon S3 Versioning",
      "AWS Shield"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Model Monitor yang terintegrasi dengan Clarify memantau bias drift dan feature attribution drift pada model di production.",
    "isMultiSelect": false
  },
  {
    "id": "AIF165",
    "number": 165,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A company wants Amazon Bedrock Guardrails to evaluate both what users send to the model and what the model returns. How should guardrails be applied?",
    "options": [
      "Guardrails can evaluate both input prompts and model responses",
      "Guardrails can only check model responses",
      "Guardrails only work on images",
      "Guardrails only apply to training data"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Bedrock Guardrails mengevaluasi input (prompt pengguna) dan output (respons model), dan bisa dipakai lintas model termasuk lewat ApplyGuardrail API.",
    "isMultiSelect": false
  },
  {
    "id": "AIF166",
    "number": 166,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "How can a company increase transparency about images generated by Amazon's image generation models?",
    "options": [
      "Use the built-in invisible watermark to identify AI-generated images",
      "Remove all metadata",
      "Disable logging",
      "Increase image resolution"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Model gambar Amazon (Nova Canvas, Titan Image Generator) menambahkan invisible watermark untuk membantu mengidentifikasi konten buatan AI.",
    "isMultiSelect": false
  },
  {
    "id": "AIF167",
    "number": 167,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A company plans to train a model on data scraped from the internet. Which responsible AI concern should it address?",
    "options": [
      "Ensuring the data is properly licensed and respects copyrights and privacy",
      "Choosing a higher temperature",
      "Increasing chunk size",
      "Using more GPUs"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Data training harus legal digunakan (lisensi, hak cipta) dan menghormati privasi. Data yang tidak jelas sumbernya berisiko hukum.",
    "isMultiSelect": false
  },
  {
    "id": "AIF168",
    "number": 168,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A customer-facing generative AI chatbot is launched. Which practice supports transparency with users?",
    "options": [
      "Clearly disclosing that users are interacting with an AI system",
      "Hiding that responses are AI-generated",
      "Removing the option to contact a human",
      "Disabling all logging"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Transparansi berarti memberi tahu pengguna bahwa mereka berinteraksi dengan AI, menjelaskan keterbatasannya, dan menyediakan jalur ke manusia.",
    "isMultiSelect": false
  },
  {
    "id": "AIF169",
    "number": 169,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which Amazon Bedrock Guardrails capability uses formal logic to validate whether model responses comply with defined rules and policies, helping prevent factual errors?",
    "options": [
      "Automated Reasoning checks",
      "Word filters",
      "Denied topics",
      "Provisioned Throughput"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Automated Reasoning checks memakai penalaran matematis/logika formal untuk memverifikasi respons terhadap kebijakan yang didefinisikan, sehingga membantu mencegah kesalahan faktual.",
    "isMultiSelect": false
  },
  {
    "id": "AIF170",
    "number": 170,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "A regulator requires a credit-scoring model whose decisions can be easily explained. Which model type is MOST interpretable?",
    "options": [
      "Linear or logistic regression",
      "A deep neural network with billions of parameters",
      "A large multimodal foundation model",
      "An ensemble of hundreds of deep networks"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Model linear/logistic regression mudah dijelaskan lewat koefisien. Model kompleks lebih akurat untuk tugas tertentu tetapi sulit diinterpretasikan (trade-off).",
    "isMultiSelect": false
  },
  {
    "id": "AIF171",
    "number": 171,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which responsible AI dimension focuses on preventing harmful system outputs and misuse?",
    "options": [
      "Safety",
      "Elasticity",
      "Throughput",
      "Durability"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Safety berfokus pada pencegahan output berbahaya dan penyalahgunaan sistem AI.",
    "isMultiSelect": false
  },
  {
    "id": "AIF172",
    "number": 172,
    "domain": 4,
    "domainName": "Domain 4: Guidelines for Responsible AI",
    "question": "Which of the following are effective ways to reduce bias in an ML model? (Select TWO.)",
    "options": [
      "Use balanced and representative training data",
      "Regularly evaluate model outcomes across demographic groups",
      "Remove all human oversight",
      "Train only on data from one group",
      "Ignore fairness metrics to improve accuracy"
    ],
    "answer": [
      0,
      1
    ],
    "answerLetter": "AB",
    "explanation": "Bias dikurangi dengan data seimbang dan representatif, evaluasi rutin per kelompok (misalnya dengan Clarify), serta human oversight.",
    "isMultiSelect": true
  },
  {
    "id": "AIF173",
    "number": 173,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company wants to ensure that data sent to Amazon Bedrock does not traverse the public internet. Which solution should it use?",
    "options": [
      "AWS PrivateLink (VPC interface endpoint)",
      "Amazon CloudFront",
      "An internet gateway",
      "Amazon Route 53 public hosted zone"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS PrivateLink dengan VPC interface endpoint memungkinkan akses privat ke Amazon Bedrock dari VPC tanpa melalui internet publik.",
    "isMultiSelect": false
  },
  {
    "id": "AIF174",
    "number": 174,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "Is customer prompt and response data used by Amazon Bedrock to train the base foundation models?",
    "options": [
      "Yes, all prompts are used to improve base models",
      "No, Amazon Bedrock does not use customer prompts and responses to train base models or share them with model providers",
      "Only if the data is stored in Amazon S3",
      "Only for models from third-party providers"
    ],
    "answer": 1,
    "answerLetter": "B",
    "explanation": "Amazon Bedrock tidak menyimpan atau menggunakan prompt/response pelanggan untuk melatih base model dan tidak membagikannya ke model provider. Data dienkripsi in transit dan at rest.",
    "isMultiSelect": false
  },
  {
    "id": "AIF175",
    "number": 175,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company needs to keep an audit trail of API calls made to Amazon Bedrock, including who invoked which model and when. Which AWS service should it use?",
    "options": [
      "AWS CloudTrail",
      "Amazon Inspector",
      "AWS Trusted Advisor",
      "Amazon Macie"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS CloudTrail mencatat API call untuk auditing. Untuk mencatat isi prompt/response, aktifkan Bedrock model invocation logging ke CloudWatch Logs atau S3.",
    "isMultiSelect": false
  },
  {
    "id": "AIF176",
    "number": 176,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company wants to discover and protect sensitive data such as PII stored in Amazon S3 buckets before using that data to train ML models. Which AWS service should it use?",
    "options": [
      "Amazon Macie",
      "Amazon GuardDuty",
      "AWS Shield",
      "AWS Audit Manager"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Macie menggunakan ML untuk menemukan dan melindungi data sensitif (PII) di Amazon S3.",
    "isMultiSelect": false
  },
  {
    "id": "AIF177",
    "number": 177,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "Which AWS service provides on-demand access to AWS compliance reports, such as SOC and ISO certifications?",
    "options": [
      "AWS Artifact",
      "AWS Config",
      "AWS Audit Manager",
      "Amazon Inspector"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS Artifact menyediakan laporan compliance AWS (SOC, ISO, PCI) dan perjanjian. Audit Manager membantu audit penggunaan AWS Anda sendiri secara berkelanjutan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF178",
    "number": 178,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "Under the AWS shared responsibility model for generative AI applications on Amazon Bedrock, which is the customer's responsibility?",
    "options": [
      "Securing the physical data centers",
      "Managing the underlying GPU hardware",
      "Configuring IAM permissions and protecting the data used in prompts and knowledge bases",
      "Patching the hypervisor"
    ],
    "answer": 2,
    "answerLetter": "C",
    "explanation": "Pelanggan bertanggung jawab atas keamanan 'in the cloud': IAM, enkripsi data, konfigurasi guardrails, dan data yang dikirim. AWS bertanggung jawab atas infrastruktur fisik dan layanan terkelola.",
    "isMultiSelect": false
  },
  {
    "id": "AIF179",
    "number": 179,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company must ensure that only specific IAM roles can invoke a particular foundation model in Amazon Bedrock. What should the company use?",
    "options": [
      "IAM policies that allow bedrock:InvokeModel on the specific model ARN",
      "Security groups on the S3 bucket",
      "Amazon Route 53 routing policies",
      "AWS Shield Advanced"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Kontrol akses ke Bedrock dilakukan dengan IAM policy (least privilege), misalnya mengizinkan bedrock:InvokeModel hanya untuk ARN model tertentu.",
    "isMultiSelect": false
  },
  {
    "id": "AIF180",
    "number": 180,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "An attacker inserts manipulated records into a training dataset to make a model behave maliciously. What is this threat called?",
    "options": [
      "Data poisoning",
      "Prompt caching",
      "Model distillation",
      "Hyperparameter tuning"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Data poisoning adalah serangan dengan menyuntikkan data berbahaya ke data training. Mitigasi: data lineage, validasi sumber data, dan kontrol akses.",
    "isMultiSelect": false
  },
  {
    "id": "AIF181",
    "number": 181,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company wants to track the origin, transformations, and versions of data and models used in its ML workflows for governance purposes. What is this practice called?",
    "options": [
      "Data lineage and model versioning",
      "Data poisoning",
      "Auto scaling",
      "Prompt engineering"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Data lineage dan versioning (mis. SageMaker Model Registry, ML Lineage Tracking) mencatat asal-usul data dan model untuk audit, reproducibility, dan governance.",
    "isMultiSelect": false
  },
  {
    "id": "AIF182",
    "number": 182,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "Which AWS service continuously evaluates resource configurations against desired rules to support compliance governance?",
    "options": [
      "AWS Config",
      "Amazon Polly",
      "Amazon Kendra",
      "AWS DataSync"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS Config memantau dan mengevaluasi konfigurasi resource terhadap rules untuk compliance dan governance.",
    "isMultiSelect": false
  },
  {
    "id": "AIF183",
    "number": 183,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company requires that its fine-tuning data and custom models in Amazon Bedrock are encrypted with keys it controls. Which service should it use?",
    "options": [
      "AWS Key Management Service (AWS KMS) customer managed keys",
      "AWS Shield",
      "Amazon Route 53",
      "AWS Direct Connect"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS KMS dengan customer managed key memberi kontrol atas enkripsi data training, custom model, dan log di Bedrock maupun SageMaker.",
    "isMultiSelect": false
  },
  {
    "id": "AIF184",
    "number": 184,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "Which security principle means granting users and roles only the permissions needed to perform their tasks?",
    "options": [
      "Least privilege",
      "Defense in depth only",
      "High availability",
      "Elasticity"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Least privilege: berikan izin minimum yang dibutuhkan melalui IAM policy. Ini praktik dasar mengamankan sistem AI.",
    "isMultiSelect": false
  },
  {
    "id": "AIF185",
    "number": 185,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company needs SageMaker training jobs to run without any internet access to protect sensitive data. What should it configure?",
    "options": [
      "Run training in a VPC with network isolation and use VPC endpoints for AWS services",
      "Assign public IP addresses to training instances",
      "Store data in a public S3 bucket",
      "Disable IAM"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Jalankan SageMaker di VPC private dengan network isolation dan VPC endpoints (PrivateLink) untuk akses ke S3 dan layanan lain tanpa internet.",
    "isMultiSelect": false
  },
  {
    "id": "AIF186",
    "number": 186,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A European company must ensure that customer data used by its AI application stays within the EU. What should the company do?",
    "options": [
      "Deploy the application and store data in AWS Regions located in the EU",
      "Use any AWS Region with the lowest price",
      "Use a global CDN to cache all data",
      "Disable encryption"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Data residency dipenuhi dengan memilih Region sesuai yurisdiksi. AWS tidak memindahkan data pelanggan keluar Region tanpa tindakan pelanggan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF187",
    "number": 187,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "Which AWS service automatically scans workloads such as EC2 instances, container images, and Lambda functions for software vulnerabilities?",
    "options": [
      "Amazon Inspector",
      "Amazon Macie",
      "AWS Artifact",
      "Amazon Comprehend"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon Inspector memindai kerentanan perangkat lunak dan paparan jaringan secara otomatis.",
    "isMultiSelect": false
  },
  {
    "id": "AIF188",
    "number": 188,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company wants to continuously collect evidence and automate audits of its AWS usage against frameworks to prepare for compliance reviews. Which service should it use?",
    "options": [
      "AWS Audit Manager",
      "AWS Artifact",
      "Amazon Polly",
      "AWS Batch"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS Audit Manager terus mengumpulkan bukti dan memetakan penggunaan AWS Anda ke framework compliance. AWS Artifact menyediakan laporan compliance milik AWS.",
    "isMultiSelect": false
  },
  {
    "id": "AIF189",
    "number": 189,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "Which AWS service uses ML to continuously monitor accounts and workloads for malicious activity and unauthorized behavior?",
    "options": [
      "Amazon GuardDuty",
      "AWS Config",
      "Amazon Kendra",
      "AWS Glue"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon GuardDuty adalah layanan threat detection yang menganalisis log (CloudTrail, VPC Flow Logs, DNS) untuk mendeteksi aktivitas mencurigakan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF190",
    "number": 190,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "Which practices are part of secure data engineering for AI systems? (Select TWO.)",
    "options": [
      "Assessing and maintaining data quality",
      "Implementing data access controls and retention policies",
      "Sharing training data publicly by default",
      "Disabling encryption to improve speed",
      "Storing credentials in prompts"
    ],
    "answer": [
      0,
      1
    ],
    "answerLetter": "AB",
    "explanation": "Secure data engineering meliputi kualitas data, kontrol akses, enkripsi, privasi, retensi data, dan pencatatan lineage.",
    "isMultiSelect": true
  },
  {
    "id": "AIF191",
    "number": 191,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company must retain a record of all prompts and responses from its Amazon Bedrock application for compliance auditing. What should it enable?",
    "options": [
      "Amazon Bedrock model invocation logging to Amazon S3 or CloudWatch Logs",
      "Amazon S3 Transfer Acceleration",
      "AWS Global Accelerator",
      "Amazon Bedrock Provisioned Throughput"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Model invocation logging mencatat request dan response Bedrock ke S3 atau CloudWatch Logs. Ini fitur opt-in yang harus diaktifkan pelanggan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF192",
    "number": 192,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "Which standard is an international management system standard specifically for artificial intelligence governance?",
    "options": [
      "ISO/IEC 42001",
      "PCI DSS",
      "ISO 9001 for manufacturing",
      "SOC 1 only"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "ISO/IEC 42001 adalah standar sistem manajemen AI. Regulasi dan standar terkait AI lainnya antara lain EU AI Act dan NIST AI RMF.",
    "isMultiSelect": false
  },
  {
    "id": "AIF193",
    "number": 193,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company trains and hosts a custom model on Amazon SageMaker AI. Under the shared responsibility model, which is the customer's responsibility?",
    "options": [
      "Securing the training data, model artifacts, and IAM access",
      "Maintaining the physical servers",
      "Managing data center power and cooling",
      "Patching the underlying host infrastructure"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Pelanggan bertanggung jawab atas data, model, konfigurasi, dan akses IAM. AWS bertanggung jawab atas infrastruktur fisik dan layanan terkelola.",
    "isMultiSelect": false
  },
  {
    "id": "AIF194",
    "number": 194,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "Which AWS framework helps organizations classify generative AI use cases by ownership level, from consumer apps to self-trained models, to determine security responsibilities?",
    "options": [
      "Generative AI Security Scoping Matrix",
      "AWS Well-Architected Cost Pillar only",
      "AWS Snow Family",
      "AWS Pricing Calculator"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Generative AI Security Scoping Matrix mengelompokkan use case GenAI ke 5 scope (consumer app, enterprise app, pre-trained model, fine-tuned model, self-trained model) untuk menentukan kebutuhan keamanan.",
    "isMultiSelect": false
  },
  {
    "id": "AIF195",
    "number": 195,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company stores ML training data in a data lake and needs fine-grained column-level and row-level access control. Which AWS service should it use?",
    "options": [
      "AWS Lake Formation",
      "Amazon SNS",
      "AWS Elastic Beanstalk",
      "Amazon Lightsail"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS Lake Formation menyediakan kontrol akses granular (database, tabel, kolom, baris) untuk data lake.",
    "isMultiSelect": false
  },
  {
    "id": "AIF196",
    "number": 196,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "An AI application needs to securely store and rotate the API keys it uses to call a third-party service. Which AWS service should be used?",
    "options": [
      "AWS Secrets Manager",
      "Amazon S3 public bucket",
      "Amazon CloudWatch dashboards",
      "AWS CloudFormation outputs"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "AWS Secrets Manager menyimpan dan merotasi secret (API key, password) dengan aman. Jangan menaruh kredensial di kode atau prompt.",
    "isMultiSelect": false
  },
  {
    "id": "AIF197",
    "number": 197,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "An ML administrator wants to quickly create least-privilege IAM roles for different ML personas, such as data scientists and MLOps engineers. Which SageMaker capability helps?",
    "options": [
      "SageMaker Role Manager",
      "SageMaker Neo",
      "SageMaker Debugger",
      "SageMaker Canvas"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "SageMaker Role Manager membantu membuat IAM role dengan izin minimum berdasarkan persona dan aktivitas ML.",
    "isMultiSelect": false
  },
  {
    "id": "AIF198",
    "number": 198,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company wants to monitor the number of invocations, latency, and errors for its Amazon Bedrock models and set alarms. Which service should it use?",
    "options": [
      "Amazon CloudWatch",
      "AWS Artifact",
      "Amazon Macie",
      "AWS DataSync"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Amazon CloudWatch menyediakan metrik Bedrock (invocations, latency, token count, errors) dan alarm untuk monitoring operasional.",
    "isMultiSelect": false
  },
  {
    "id": "AIF199",
    "number": 199,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "A company wants to use customer data to train a model while protecting individual privacy. Which technique should it apply before training?",
    "options": [
      "Anonymize or mask personally identifiable information (PII)",
      "Make the dataset public",
      "Increase model temperature",
      "Remove encryption"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Anonimisasi atau masking PII (misalnya deteksi dengan Macie atau Comprehend) melindungi privasi sebelum data dipakai untuk training.",
    "isMultiSelect": false
  },
  {
    "id": "AIF200",
    "number": 200,
    "domain": 5,
    "domainName": "Domain 5: Security, Compliance, and Governance for AI Solutions",
    "question": "An attacker repeatedly queries a deployed model to reconstruct sensitive training data or replicate the model. Which mitigation is MOST appropriate?",
    "options": [
      "Apply access controls, rate limiting, and monitoring on the model endpoint",
      "Make the endpoint public without authentication",
      "Increase the model size",
      "Remove all logging"
    ],
    "answer": 0,
    "answerLetter": "A",
    "explanation": "Serangan model inversion atau extraction dimitigasi dengan autentikasi, IAM, rate limiting/throttling, dan monitoring pola query yang mencurigakan.",
    "isMultiSelect": false
  }
];
