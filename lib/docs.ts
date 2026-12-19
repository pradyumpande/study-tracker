import type { Doc, TrackSlug } from "./types";

// Official documentation and primary articles for every day and every gap topic.
// Prefer the vendor's own docs, the original paper or spec, or the standard reference article.

const d = (title: string, url: string): Doc => ({ title, url });

// Links reused across tracks.
const PY_TUTORIAL_DS = d("Python tutorial: data structures", "https://docs.python.org/3/tutorial/datastructures.html");
const PY_STR = d("Python: string methods", "https://docs.python.org/3/builtins/stdtypes.html#string-methods");
const PY_COLLECTIONS = d("Python: collections (Counter, defaultdict, deque)", "https://docs.python.org/3/library/collections.html");
const PY_SORTING = d("Python: Sorting HOWTO", "https://docs.python.org/3/howto/sorting.html");
const PY_ASYNCIO = d("Python: asyncio", "https://docs.python.org/3/library/asyncio.html");
const LC_ARRAYS = d("LeetCode Explore: Arrays 101", "https://leetcode.com/explore/learn/card/fun-with-arrays/");
const LC_ARRAY_STRING = d("LeetCode Explore: Array and String", "https://leetcode.com/explore/learn/card/array-and-string/");
const LC_SLIDING = d("LeetCode: sliding window problem list", "https://leetcode.com/problem-list/sliding-window/");
const LC_TWO_PTR = d("LeetCode: two pointers problem list", "https://leetcode.com/problem-list/two-pointers/");
const LC_STACK = d("LeetCode Explore: Queue & Stack", "https://leetcode.com/explore/learn/card/queue-stack/");

const NUMPY_BEGIN = d("NumPy: the absolute basics for beginners", "https://numpy.org/doc/stable/user/absolute_beginners.html");
const SK_MODEL_EVAL = d("scikit-learn: metrics and scoring", "https://scikit-learn.org/stable/modules/model_evaluation.html");
const RULES_OF_ML = d("Google: Rules of Machine Learning", "https://developers.google.com/machine-learning/guides/rules-of-ml");
const HUYEN_MLSD = d("Chip Huyen: Machine Learning Systems Design", "https://huyenchip.com/machine-learning-systems-design/toc.html");
const GOOGLE_MLOPS = d(
  "Google Cloud: MLOps continuous delivery and automation pipelines",
  "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
);
const GOOGLE_RECSYS = d("Google: Recommendation Systems course", "https://developers.google.com/machine-learning/recommendation");
const ATTENTION_PAPER = d("Paper: Attention Is All You Need", "https://arxiv.org/abs/1706.03762");
const HF_LLM_COURSE = d("Hugging Face LLM Course", "https://huggingface.co/learn/llm-course/chapter1/1");
const PYTORCH_BASICS = d("PyTorch: Learn the Basics", "https://docs.pytorch.org/tutorials/beginner/basics/intro.html");
const VLLM = d("vLLM documentation", "https://docs.vllm.ai/en/latest/");
const PAGED_ATTENTION = d("Paper: PagedAttention (vLLM)", "https://arxiv.org/abs/2309.06180");

const FASTAPI = d("FastAPI tutorial", "https://fastapi.tiangolo.com/tutorial/");
const FASTAPI_DOCKER = d("FastAPI in containers (Docker)", "https://fastapi.tiangolo.com/deployment/docker/");
const PYDANTIC = d("Pydantic documentation", "https://pydantic.dev/docs/validation/latest/get-started/");
const DOCKER_START = d("Docker: Get started", "https://docs.docker.com/get-started/");
const GH_ACTIONS = d("GitHub Actions documentation", "https://docs.github.com/en/actions");

const CLAUDE = "https://platform.claude.com/docs/en";
const CLAUDE_INTRO = d("Claude docs: Intro to Claude", "https://platform.claude.com/docs/en/home");
const CLAUDE_MESSAGES = d("Claude API: Messages", `${CLAUDE}/api/messages`);
const CLAUDE_TOOL_USE = d("Claude docs: Tool use", `${CLAUDE}/agents-and-tools/tool-use/overview`);
const CLAUDE_STRUCTURED = d("Claude docs: Structured outputs", `${CLAUDE}/build-with-claude/structured-outputs`);
const CLAUDE_PROMPTING = d("Claude docs: Prompt engineering overview", `${CLAUDE}/build-with-claude/prompt-engineering/overview`);
const CLAUDE_CACHING = d("Claude docs: Prompt caching", `${CLAUDE}/build-with-claude/prompt-caching`);
const CLAUDE_VISION = d("Claude docs: Vision", `${CLAUDE}/build-with-claude/vision`);
const CLAUDE_PDF = d("Claude docs: PDF support", `${CLAUDE}/build-with-claude/pdf-support`);
const CLAUDE_CITATIONS = d("Claude docs: Citations", `${CLAUDE}/build-with-claude/citations`);
const CLAUDE_EVALS = d("Claude docs: Create strong empirical evaluations", `${CLAUDE}/test-and-evaluate/develop-tests`);
const CLAUDE_AGENT_SDK = d("Claude Agent SDK overview", "https://code.claude.com/docs/en/agent-sdk/overview");
const OPENAI_DOCS = d("OpenAI API documentation", "https://developers.openai.com/api/docs");
const GEMINI_DOCS = d("Gemini API documentation", "https://aistudio.google.com/docs");
const EFFECTIVE_AGENTS = d("Anthropic: Building effective agents", "https://www.anthropic.com/research/building-effective-agents");
const CONTEXT_ENG = d(
  "Anthropic: Effective context engineering for AI agents",
  "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents",
);
const CONTEXTUAL_RETRIEVAL = d("Anthropic: Contextual retrieval", "https://www.anthropic.com/research/contextual-retrieval");
const MCP_INTRO = d("Model Context Protocol: introduction", "https://modelcontextprotocol.io/docs/getting-started/intro");
const MCP_SPEC = d("Model Context Protocol specification", "https://modelcontextprotocol.io/specification/latest");
const LANGGRAPH = d("LangGraph documentation", "https://docs.langchain.com/oss/python/langgraph/overview");
const LANGGRAPH_HITL = d("LangGraph: interrupts (human in the loop)", "https://docs.langchain.com/oss/python/langgraph/interrupts");
const GOOGLE_ADK = d("Google Agent Development Kit (ADK)", "https://adk.dev/");
const HAMEL_EVALS = d("Hamel Husain: Your AI product needs evals", "https://hamel.dev/blog/posts/evals/");
const OWASP_LLM = d("OWASP Top 10 for LLM applications", "https://genai.owasp.org/llm-top-10/");
const HUYEN_GENAI = d("Chip Huyen: Building a generative AI platform", "https://huyenchip.com/2024/07/25/genai-platform.html");
const QDRANT = d("Qdrant documentation", "https://qdrant.tech/documentation/");

const GCP_IAM = d("IAM overview", "https://docs.cloud.google.com/iam/docs/overview");
const GCP_SA = d("Service accounts overview", "https://docs.cloud.google.com/iam/docs/service-account-overview");
const GCP_VPC = d("VPC networks", "https://docs.cloud.google.com/vpc/docs/vpc");
const GCP_STORAGE = d("Cloud Storage: product overview", "https://docs.cloud.google.com/storage/docs/introduction");
const GCP_SECRETS = d("Secret Manager overview", "https://docs.cloud.google.com/secret-manager/docs/overview");
const GCP_RUN = d("Cloud Run documentation", "https://docs.cloud.google.com/run/docs");
const GCP_BUILD = d("Cloud Build overview", "https://docs.cloud.google.com/build/docs/overview");
const GCP_ARCH_FRAMEWORK = d("Google Cloud Well-Architected Framework", "https://docs.cloud.google.com/architecture/framework");
const GCP_PMLE = d("Professional Machine Learning Engineer certification", `https://cloud.google.com/learn/certification/machine-learning-engineer`);
const GCP_VERTEX_GENAI = d("Agent Platform (Vertex AI): Gemini and models", "https://docs.cloud.google.com/gemini/platform/models");
const GCP_LOGGING = d("Cloud Logging documentation", "https://docs.cloud.google.com/logging/docs");

const SD_PRIMER = d("The System Design Primer", "https://github.com/donnemartin/system-design-primer");
const SRE_SLO = d("Google SRE book: Service Level Objectives", "https://sre.google/sre-book/service-level-objectives/");
const SRE_INCIDENTS = d("Google SRE book: Managing incidents", "https://sre.google/sre-book/managing-incidents/");
const AWS_BACKOFF = d(
  "Amazon Builders' Library: Timeouts, retries and backoff with jitter",
  "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter",
);
const OUTBOX = d("microservices.io: Transactional outbox", "https://microservices.io/patterns/data/transactional-outbox.html");
const KAFKA = d("Apache Kafka: introduction", "https://kafka.apache.org/intro");
const BEAM_GUIDE = d("Apache Beam programming guide", "https://beam.apache.org/documentation/programming-guide/");
const MDN_HTTP = d("MDN: An overview of HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview");
const OWASP_TOP10 = d("OWASP Top 10", "https://owasp.org/projects/top-ten");
const OWASP_ASVS = d(
  "OWASP Application Security Verification Standard",
  "https://asvs.owasp.org/",
);
const DESIGN_DOCS = d("Design docs at Google", "https://www.industrialempathy.com/posts/design-docs-at-google/");
const GOOGLE_TECH_WRITING = d("Google: Technical writing courses", "https://developers.google.com/tech-writing");
const YC_TALK_TO_USERS = d("Y Combinator: How to talk to users", "https://www.ycombinator.com/library/Iq-how-to-talk-to-users");
const HELLO_SD = "https://www.hellointerview.com/learn/system-design";

export const DOCS: Record<TrackSlug, { days: Record<number, Doc[]>; gaps: Record<string, Doc[]> }> = {
  dsa: {
    days: {
      1: [
        d("Python wiki: time complexity of built-in types", "https://wiki.python.org/moin/TimeComplexity"),
        d("Python tutorial: dictionaries", "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"),
      ],
      2: [LC_ARRAYS, d("Python: built-in functions (min, max, sum)", "https://docs.python.org/3/builtins/functions.html")],
      3: [LC_ARRAYS, LC_ARRAY_STRING],
      4: [LC_ARRAYS, d("Python: math module", "https://docs.python.org/3/library/math.html")],
      5: [
        d("Maximum subarray problem (Kadane's algorithm)", "https://en.wikipedia.org/wiki/Maximum_subarray_problem"),
        d("Python: itertools.accumulate", "https://docs.python.org/3/library/itertools.html#itertools.accumulate"),
      ],
      6: [d("Dutch national flag problem", "https://en.wikipedia.org/wiki/Dutch_national_flag_problem"), LC_ARRAY_STRING],
      7: [PY_SORTING, d("Prefix sum", "https://en.wikipedia.org/wiki/Prefix_sum")],
      8: [
        d("Python: set types", "https://docs.python.org/3/builtins/stdtypes.html#set-types-set-frozenset"),
        d("Bucket sort", "https://en.wikipedia.org/wiki/Bucket_sort"),
        PY_COLLECTIONS,
      ],
      9: [
        d("Permutations in lexicographic order", "https://en.wikipedia.org/wiki/Permutation#Generation_in_lexicographic_order"),
        d("Python: itertools", "https://docs.python.org/3/library/itertools.html"),
      ],
      10: [LC_ARRAY_STRING, LC_ARRAYS],
      11: [PY_STR, d("Python: text sequence type (str)", "https://docs.python.org/3/builtins/stdtypes.html#text-sequence-type-str")],
      12: [d("Python: collections.Counter", "https://docs.python.org/3/library/collections.html#collections.Counter"), PY_STR],
      13: [d("Python: using lists as stacks", "https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks"), LC_STACK],
      14: [d("Python: ord() and chr()", "https://docs.python.org/3/builtins/functions.html#ord"), PY_TUTORIAL_DS],
      15: [d("cp-algorithms: prefix function (KMP)", "https://cp-algorithms.com/string/prefix-function.html"), PY_STR],
      16: [PY_STR, d("Python: re (regular expressions)", "https://docs.python.org/3/library/re.html")],
      17: [
        d("Python: collections.defaultdict", "https://docs.python.org/3/library/collections.html#collections.defaultdict"),
        d("Python glossary: hashable", "https://docs.python.org/3/glossary.html#term-hashable"),
      ],
      18: [d("cp-algorithms: Manacher's algorithm", "https://cp-algorithms.com/string/manacher.html"), LC_ARRAY_STRING],
      19: [d("Shunting yard algorithm", "https://en.wikipedia.org/wiki/Shunting_yard_algorithm"), LC_STACK],
      20: [PY_STR, LC_ARRAY_STRING],
      21: [LC_SLIDING, d("Python: collections.deque", "https://docs.python.org/3/library/collections.html#collections.deque")],
      22: [LC_SLIDING, PY_TUTORIAL_DS],
      23: [LC_SLIDING, PY_COLLECTIONS],
      24: [LC_SLIDING, d("Python: collections.Counter", "https://docs.python.org/3/library/collections.html#collections.Counter")],
      25: [
        d("cp-algorithms: minimum stack / minimum queue", "https://cp-algorithms.com/data_structures/stack_queue_modification.html"),
        LC_SLIDING,
      ],
      26: [LC_TWO_PTR, LC_ARRAY_STRING],
      27: [LC_TWO_PTR, LC_ARRAY_STRING],
      28: [LC_TWO_PTR, d("Python: bisect", "https://docs.python.org/3/library/bisect.html")],
      29: [LC_TWO_PTR, PY_SORTING],
      30: [LC_TWO_PTR, LC_SLIDING],
    },
    gaps: {
      "Binary search, including on the answer": [
        d("LeetCode Explore: Binary Search", "https://leetcode.com/explore/learn/card/binary-search/"),
        d("cp-algorithms: binary search", "https://cp-algorithms.com/num_methods/binary_search.html"),
      ],
      "Linked lists: reverse, detect a cycle, merge": [
        d("LeetCode Explore: Linked List", "https://leetcode.com/explore/learn/card/linked-list/"),
      ],
      "Trees and graphs: BFS and DFS": [
        d("LeetCode Explore: Binary Tree", "https://leetcode.com/explore/learn/card/data-structure-tree/"),
        d("LeetCode Explore: Graph", "https://leetcode.com/explore/learn/card/graph/"),
        d("cp-algorithms: breadth-first search", "https://cp-algorithms.com/graph/breadth-first-search.html"),
      ],
      "Heaps and priority queues": [
        d("Python: heapq", "https://docs.python.org/3/library/heapq.html"),
        d("LeetCode Explore: Heap", "https://leetcode.com/explore/learn/card/heap/"),
      ],
      "Monotonic stacks": [d("LeetCode: monotonic stack problem list", "https://leetcode.com/problem-list/monotonic-stack/"), LC_STACK],
      "Intro dynamic programming": [
        d("LeetCode Explore: Dynamic Programming", "https://leetcode.com/explore/learn/card/dynamic-programming/"),
        d("Python: functools.cache", "https://docs.python.org/3/library/functools.html#functools.cache"),
      ],
    },
  },

  ml: {
    days: {
      1: [NUMPY_BEGIN, d("NumPy: broadcasting", "https://numpy.org/doc/stable/user/basics.broadcasting.html")],
      2: [
        d("pandas: 10 minutes to pandas", "https://pandas.pydata.org/docs/user_guide/10min.html"),
        d("pandas: comparison with SQL", "https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_sql.html"),
      ],
      3: [
        d("Dive into Deep Learning: linear algebra", "https://d2l.ai/chapter_preliminaries/linear-algebra.html"),
        d("NumPy: linear algebra (numpy.linalg)", "https://numpy.org/doc/stable/reference/routines.linalg.html"),
        d("MIT 18.06 Linear Algebra (OCW)", "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"),
      ],
      4: [
        d("scikit-learn: decomposing signals (PCA)", "https://scikit-learn.org/stable/modules/decomposition.html"),
        d("NumPy: numpy.linalg.svd", "https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html"),
      ],
      5: [
        d("Dive into Deep Learning: calculus", "https://d2l.ai/chapter_preliminaries/calculus.html"),
        d("Dive into Deep Learning: gradient descent", "https://d2l.ai/chapter_optimization/gd.html"),
      ],
      6: [
        d("Dive into Deep Learning: probability and statistics", "https://d2l.ai/chapter_preliminaries/probability.html"),
        d("SciPy: statistical functions (scipy.stats)", "https://docs.scipy.org/doc/scipy/reference/stats.html"),
      ],
      7: [
        d("scikit-learn: underfitting vs overfitting", "https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html"),
        d("Google ML Crash Course: overfitting", "https://developers.google.com/machine-learning/crash-course/overfitting"),
      ],
      8: [d("Google: Introduction to ML problem framing", "https://developers.google.com/machine-learning/problem-framing"), RULES_OF_ML],
      9: [
        d("scikit-learn: linear models", "https://scikit-learn.org/stable/modules/linear_model.html"),
        d("Google ML Crash Course: linear regression", "https://developers.google.com/machine-learning/crash-course/linear-regression"),
        d("Google ML Crash Course: logistic regression", "https://developers.google.com/machine-learning/crash-course/logistic-regression"),
      ],
      10: [
        d("scikit-learn: decision trees", "https://scikit-learn.org/stable/modules/tree.html"),
        d("scikit-learn: ensembles (random forests)", "https://scikit-learn.org/stable/modules/ensemble.html"),
        d("Google: Decision Forests course", "https://developers.google.com/machine-learning/decision-forests"),
      ],
      11: [
        d("XGBoost: introduction to boosted trees", "https://xgboost.readthedocs.io/en/stable/tutorials/model.html"),
        d("LightGBM documentation", "https://lightgbm.readthedocs.io/en/stable/"),
      ],
      12: [SK_MODEL_EVAL, d("Google ML Crash Course: classification metrics", "https://developers.google.com/machine-learning/crash-course/classification")],
      13: [
        d("scikit-learn: cross-validation", "https://scikit-learn.org/stable/modules/cross_validation.html"),
        d("scikit-learn: common pitfalls (data leakage)", "https://scikit-learn.org/stable/common_pitfalls.html"),
      ],
      14: [
        d("scikit-learn: preprocessing data", "https://scikit-learn.org/stable/modules/preprocessing.html"),
        d("imbalanced-learn user guide", "https://imbalanced-learn.org/stable/user_guide.html"),
      ],
      15: [
        d("scikit-learn: clustering", "https://scikit-learn.org/stable/modules/clustering.html"),
        d("scikit-learn: manifold learning (t-SNE)", "https://scikit-learn.org/stable/modules/manifold.html"),
      ],
      16: [d("Kaggle Learn", "https://www.kaggle.com/learn"), d("Kaggle competitions", "https://www.kaggle.com/competitions")],
      17: [
        d("Dive into Deep Learning: multilayer perceptrons", "https://d2l.ai/chapter_multilayer-perceptrons/mlp.html"),
        d("Michael Nielsen: Neural Networks and Deep Learning", "http://neuralnetworksanddeeplearning.com/"),
      ],
      18: [
        d("CS231n: backpropagation, intuitions", "https://cs231n.github.io/optimization-2/"),
        d("Dive into Deep Learning: backpropagation", "https://d2l.ai/chapter_multilayer-perceptrons/backprop.html"),
      ],
      19: [
        PYTORCH_BASICS,
        d("PyTorch: automatic differentiation", "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html"),
      ],
      20: [
        d("PyTorch: torch.optim", "https://docs.pytorch.org/docs/stable/optim.html"),
        d("Dive into Deep Learning: optimisation algorithms", "https://d2l.ai/chapter_optimization/index.html"),
        d("Dive into Deep Learning: dropout", "https://d2l.ai/chapter_multilayer-perceptrons/dropout.html"),
      ],
      21: [
        d("CS231n: convolutional neural networks", "https://cs231n.github.io/convolutional-networks/"),
        d("PyTorch: training a classifier (CIFAR-10)", "https://docs.pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html"),
      ],
      22: [
        d("Dive into Deep Learning: recurrent neural networks", "https://d2l.ai/chapter_recurrent-neural-networks/index.html"),
        d("Chris Olah: Understanding LSTM networks", "https://colah.github.io/posts/2015-08-Understanding-LSTMs/"),
      ],
      23: [
        d("Dive into Deep Learning: attention and Transformers", "https://d2l.ai/chapter_attention/index.html"),
        d("Jay Alammar: The Illustrated Transformer", "https://jalammar.github.io/illustrated-transformer/"),
      ],
      24: [
        ATTENTION_PAPER,
        d("Harvard NLP: The Annotated Transformer", "https://nlp.seas.harvard.edu/annotated-transformer/"),
        HF_LLM_COURSE,
      ],
      25: [
        d("PyTorch: transfer learning tutorial", "https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html"),
        d("Hugging Face Transformers: fine-tuning", "https://huggingface.co/docs/transformers/training"),
      ],
      26: [
        d("Dive into Deep Learning: GANs", "https://d2l.ai/chapter_generative-adversarial-networks/gan.html"),
        d("Hugging Face Diffusers documentation", "https://huggingface.co/docs/diffusers/index"),
        d("Paper: Auto-Encoding Variational Bayes (VAE)", "https://arxiv.org/abs/1312.6114"),
      ],
      27: [d("MLflow documentation", "https://mlflow.org/docs/latest/"), d("Weights & Biases documentation", "https://docs.wandb.ai/")],
      28: [FASTAPI, FASTAPI_DOCKER, DOCKER_START],
      29: [GOOGLE_MLOPS, d("Evidently documentation (drift monitoring)", "https://docs.evidentlyai.com/introduction")],
      30: [RULES_OF_ML, HUYEN_MLSD],
    },
    gaps: {
      "Recommendation systems": [GOOGLE_RECSYS],
      "Time-series forecasting": [
        d("Forecasting: Principles and Practice (3rd ed.)", "https://otexts.com/fpp3/"),
        d("statsmodels: time series analysis", "https://www.statsmodels.org/stable/tsa.html"),
      ],
      "LoRA, QLoRA and efficient fine-tuning": [
        d("Hugging Face PEFT documentation", "https://huggingface.co/docs/peft/index"),
        d("Paper: LoRA", "https://arxiv.org/abs/2106.09685"),
        d("Paper: QLoRA", "https://arxiv.org/abs/2305.14314"),
      ],
      "Efficient inference: quantisation, batching, vLLM": [
        VLLM,
        d("Hugging Face: quantization overview", "https://huggingface.co/docs/transformers/main/en/quantization/overview"),
        PAGED_ATTENTION,
      ],
      "Feature stores and data validation": [
        d("Feast documentation", "https://docs.feast.dev/"),
        d("Great Expectations documentation", "https://docs.greatexpectations.io/docs/home/"),
      ],
      "Causal inference basics": [
        d("Causal Inference for the Brave and True", "https://matheusfacure.github.io/python-causality-handbook/landing-page.html"),
        d("DoWhy documentation", "https://www.pywhy.org/dowhy/"),
      ],
    },
  },

  ai: {
    days: {
      1: [HF_LLM_COURSE, d("Paper: InstructGPT (RLHF)", "https://arxiv.org/abs/2203.02155"), CLAUDE_INTRO],
      2: [
        d("Hugging Face: tokenizer summary (BPE)", "https://huggingface.co/docs/transformers/tokenizer_summary"),
        d("Claude docs: Context windows", `${CLAUDE}/build-with-claude/context-windows`),
        d("OpenAI tokenizer", "https://platform.openai.com/tokenizer"),
      ],
      3: [FASTAPI, d("FastAPI: concurrency and async/await", "https://fastapi.tiangolo.com/async/"), PYDANTIC, PY_ASYNCIO],
      4: [
        d("PostgreSQL tutorial", "https://www.postgresql.org/docs/current/tutorial.html"),
        d("FastAPI: OAuth2 with JWT", "https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/"),
        d("pytest: get started", "https://docs.pytest.org/en/stable/getting-started.html"),
        d("SQLAlchemy 2.0 tutorial", "https://docs.sqlalchemy.org/en/20/tutorial/"),
      ],
      5: [
        DOCKER_START,
        d("Docker: multi-stage builds", "https://docs.docker.com/build/building/multi-stage/"),
        d("Docker Compose documentation", "https://docs.docker.com/compose/"),
      ],
      6: [
        CLAUDE_MESSAGES,
        d("Claude docs: Streaming messages", `${CLAUDE}/build-with-claude/streaming`),
        OPENAI_DOCS,
        GEMINI_DOCS,
        d("MDN: Server-sent events", "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events"),
      ],
      7: [
        CLAUDE_STRUCTURED,
        d("OpenAI: Structured outputs", "https://developers.openai.com/api/docs/guides/structured-outputs"),
        d("JSON Schema: learn", "https://json-schema.org/learn"),
        PYDANTIC,
      ],
      8: [
        CLAUDE_PROMPTING,
        d("Anthropic: interactive prompt engineering tutorial", "https://github.com/anthropics/prompt-eng-interactive-tutorial"),
        d("OpenAI: Prompt engineering", "https://developers.openai.com/api/docs/guides/prompt-engineering"),
      ],
      9: [CLAUDE_TOOL_USE, d("OpenAI: Function calling", "https://developers.openai.com/api/docs/guides/function-calling")],
      10: [
        d("Claude docs: Embeddings", `${CLAUDE}/build-with-claude/embeddings`),
        d("Google ML Crash Course: embeddings", "https://developers.google.com/machine-learning/crash-course/embeddings"),
        d("Sentence Transformers documentation", "https://sbert.net/"),
      ],
      11: [
        CLAUDE_CACHING,
        d("Claude docs: Reducing latency", `${CLAUDE}/test-and-evaluate/strengthen-guardrails/reduce-latency`),
        d("OpenAI: Prompt caching", "https://developers.openai.com/api/docs/guides/prompt-caching"),
      ],
      12: [CLAUDE_VISION, CLAUDE_PDF, d("Gemini API: document understanding", "https://aistudio.google.com/docs/document-processing")],
      13: [CONTEXTUAL_RETRIEVAL, d("Pinecone: chunking strategies", "https://www.pinecone.io/learn/chunking-strategies/")],
      14: [
        d("pgvector", "https://github.com/pgvector/pgvector"),
        QDRANT,
        d("Chroma documentation", "https://docs.trychroma.com/docs/overview/introduction"),
        d("Paper: HNSW", "https://arxiv.org/abs/1603.09320"),
      ],
      15: [
        d("Okapi BM25", "https://en.wikipedia.org/wiki/Okapi_BM25"),
        d("Paper: Reciprocal Rank Fusion", "https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf"),
        d("Qdrant: hybrid search", "https://qdrant.tech/documentation/search-tuning/hybrid-search/"),
      ],
      16: [
        CLAUDE_CITATIONS,
        d("Sentence Transformers: cross-encoders", "https://sbert.net/docs/cross_encoder/usage/usage.html"),
        d("Cohere: Rerank overview", "https://docs.cohere.com/docs/rerank-overview"),
      ],
      17: [d("Ragas documentation", "https://docs.ragas.io/en/stable/"), CLAUDE_EVALS],
      18: [
        CONTEXT_ENG,
        d("Chroma research: Context rot", "https://www.trychroma.com/research/context-rot"),
        d("Claude docs: Long context prompting", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting"),
      ],
      19: [
        d("Paper: HyDE (precise zero-shot dense retrieval)", "https://arxiv.org/abs/2212.10496"),
        d("Paper: Retrieval-Augmented Generation for LLMs, a survey", "https://arxiv.org/abs/2312.10997"),
        CONTEXTUAL_RETRIEVAL,
      ],
      20: [EFFECTIVE_AGENTS, CLAUDE_AGENT_SDK],
      21: [
        LANGGRAPH_HITL,
        AWS_BACKOFF,
        d("Stripe: idempotent requests", "https://docs.stripe.com/api/idempotent_requests"),
      ],
      22: [
        MCP_INTRO,
        d("MCP: build a server", "https://modelcontextprotocol.io/docs/develop/build-server"),
        MCP_SPEC,
      ],
      23: [
        LANGGRAPH,
        d("LangGraph: persistence", "https://docs.langchain.com/oss/python/langgraph/persistence"),
        GOOGLE_ADK,
      ],
      24: [
        d("Claude docs: Customer support agent guide", `${CLAUDE}/about-claude/use-case-guides/customer-support-chat`),
        CLAUDE_TOOL_USE,
        EFFECTIVE_AGENTS,
      ],
      25: [HAMEL_EVALS, CLAUDE_EVALS, d("OpenAI: Evals guide", "https://developers.openai.com/api/docs/guides/evals")],
      26: [
        d("Hamel Husain: Creating an LLM-as-a-judge", "https://hamel.dev/blog/posts/llm-judge/"),
        GH_ACTIONS,
        d("promptfoo: GitHub Action", "https://www.promptfoo.dev/docs/integrations/github-action/"),
      ],
      27: [
        d("Claude docs: Memory tool", `${CLAUDE}/agents-and-tools/tool-use/memory-tool`),
        d("LangChain: memory concepts", "https://docs.langchain.com/oss/python/concepts/memory"),
        d("Paper: MemGPT", "https://arxiv.org/abs/2310.08560"),
      ],
      28: [
        GCP_RUN,
        d("Azure App Service documentation", "https://learn.microsoft.com/en-us/azure/app-service/"),
        d("Langfuse documentation", "https://langfuse.com/docs"),
        d("OpenTelemetry: generative AI semantic conventions", "https://opentelemetry.io/docs/specs/semconv/gen-ai/"),
      ],
      29: [
        OWASP_LLM,
        d("Simon Willison: prompt injection series", "https://simonwillison.net/series/prompt-injection/"),
        d("Claude docs: Mitigate jailbreaks and prompt injections", `${CLAUDE}/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks`),
      ],
      30: [HUYEN_GENAI, EFFECTIVE_AGENTS],
    },
    gaps: {
      "Fine-tuning vs RAG vs prompting": [
        d("OpenAI: Optimizing LLM accuracy", "https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy"),
        CLAUDE_PROMPTING,
      ],
      "Open-weight models and local inference": [VLLM, d("Ollama", "https://github.com/ollama/ollama")],
      "Inference optimisation: KV cache, batching, quantisation": [
        d("Hugging Face: LLM inference optimization", "https://huggingface.co/docs/transformers/main/en/llm_optims"),
        PAGED_ATTENTION,
        VLLM,
      ],
      "Voice and realtime agents": [
        d("OpenAI: Realtime API", "https://developers.openai.com/api/docs/guides/realtime"),
        d("Gemini Live API", "https://aistudio.google.com/docs/live-api"),
        d("LiveKit Agents documentation", "https://docs.livekit.io/agents/"),
      ],
      "Safety, privacy and auditability": [
        d("NIST AI Risk Management Framework", "https://www.nist.gov/itl/ai-risk-management-framework"),
        OWASP_LLM,
      ],
      "Async Python in depth": [PY_ASYNCIO, d("Python: coroutines and tasks", "https://docs.python.org/3/library/asyncio-task.html")],
    },
  },

  cloud: {
    days: {
      1: [
        d("Resource hierarchy", "https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"),
        d("Geography and regions", "https://docs.cloud.google.com/docs/geography-and-regions"),
        d("Create, edit or delete budgets", "https://docs.cloud.google.com/billing/docs/how-to/budgets"),
      ],
      2: [d("gcloud CLI overview", "https://docs.cloud.google.com/sdk/gcloud"), d("Cloud Shell documentation", "https://docs.cloud.google.com/shell/docs")],
      3: [GCP_IAM, GCP_SA, d("IAM roles overview", "https://docs.cloud.google.com/iam/docs/roles-overview")],
      4: [
        GCP_VPC,
        d("VPC firewall rules", "https://docs.cloud.google.com/firewall/docs/firewalls"),
        d("Private Google Access", "https://docs.cloud.google.com/vpc/docs/private-google-access"),
      ],
      5: [
        d("Cloud Load Balancing overview", "https://docs.cloud.google.com/load-balancing/docs/load-balancing-overview"),
        d("Cloud DNS overview", "https://docs.cloud.google.com/dns/docs/overview"),
        d("Cloud CDN overview", "https://docs.cloud.google.com/cdn/docs/overview"),
        d("Cloud NAT overview", "https://docs.cloud.google.com/nat/docs/overview"),
      ],
      6: [
        GCP_STORAGE,
        d("Storage classes", "https://docs.cloud.google.com/storage/docs/storage-classes"),
        d("Signed URLs", "https://docs.cloud.google.com/storage/docs/access-control/signed-urls"),
      ],
      7: [GCP_SECRETS, d("Cloud KMS overview", "https://docs.cloud.google.com/kms/docs/key-management-service"), d("Shared responsibility and shared fate", "https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate")],
      8: [
        d("Compute Engine instances", "https://docs.cloud.google.com/compute/docs/instances"),
        d("Managed instance groups", "https://docs.cloud.google.com/compute/docs/instance-groups"),
        d("Autoscaling groups of instances", "https://docs.cloud.google.com/compute/docs/autoscaler"),
      ],
      9: [d("Artifact Registry overview", "https://docs.cloud.google.com/artifact-registry/docs/overview"), DOCKER_START],
      10: [d("What is Cloud Run", "https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run"), GCP_RUN],
      11: [
        d("GKE overview", "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview"),
        d("Kubernetes: concepts overview", "https://kubernetes.io/docs/concepts/overview/"),
        d("Autopilot overview", "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview"),
      ],
      12: [
        d("GPUs in GKE", "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/gpus"),
        d("Workload Identity Federation for GKE", "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/workload-identity"),
        d("Kubernetes: Horizontal Pod Autoscaling", "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"),
      ],
      13: [
        GCP_BUILD,
        d("Cloud Deploy overview", "https://docs.cloud.google.com/deploy/docs/overview"),
        d("Workload Identity Federation", "https://docs.cloud.google.com/iam/docs/workload-identity-federation"),
      ],
      14: [
        d("Terraform: get started with Google Cloud", "https://developer.hashicorp.com/terraform/tutorials/gcp-get-started"),
        d("Terraform Google provider", "https://registry.terraform.io/providers/hashicorp/google/latest/docs"),
        d("Terraform on Google Cloud", "https://docs.cloud.google.com/docs/terraform"),
      ],
      15: [
        d("Cloud SQL documentation", "https://docs.cloud.google.com/sql/docs"),
        d("Spanner documentation", "https://docs.cloud.google.com/spanner/docs"),
        d("Firestore documentation", "https://docs.cloud.google.com/firestore/native/docs"),
        d("Bigtable documentation", "https://docs.cloud.google.com/bigtable/docs"),
      ],
      16: [
        d("BigQuery overview", "https://docs.cloud.google.com/bigquery/docs/introduction"),
        d("Partitioned tables", "https://docs.cloud.google.com/bigquery/docs/partitioned-tables"),
        d("Clustered tables", "https://docs.cloud.google.com/bigquery/docs/clustered-tables"),
      ],
      17: [d("BigQuery ML introduction", "https://docs.cloud.google.com/bigquery/docs/bqml-introduction")],
      18: [
        d("Pub/Sub overview", "https://docs.cloud.google.com/pubsub/docs/overview"),
        d("Dead-letter topics", "https://docs.cloud.google.com/pubsub/docs/dead-letter-topics"),
      ],
      19: [d("Dataflow overview", "https://docs.cloud.google.com/dataflow/docs/overview"), BEAM_GUIDE],
      20: [
        d("Serverless Spark (Dataproc Serverless) overview", "https://docs.cloud.google.com/managed-spark/docs/serverless-overview"),
        d("Cloud Composer documentation", "https://docs.cloud.google.com/composer/docs"),
        d("Apache Airflow documentation", "https://airflow.apache.org/docs/"),
      ],
      21: [
        d("Knowledge Catalog (formerly Dataplex) documentation", "https://docs.cloud.google.com/knowledge-catalog/docs"),
        d("Sensitive Data Protection documentation", "https://docs.cloud.google.com/sensitive-data-protection/docs"),
        d("BigQuery column-level access control", "https://docs.cloud.google.com/bigquery/docs/column-level-security-intro"),
      ],
      22: [
        d("Agent Platform (Vertex AI): Workbench introduction", "https://docs.cloud.google.com/gemini-enterprise-agent-platform/notebooks/workbench/introduction"),
        d("Agent Platform (Vertex AI): custom training overview", "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/overview"),
      ],
      23: [
        d("Agent Platform (Vertex AI): Pipelines introduction", "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction"),
        d("Agent Platform (Vertex AI): Experiments", "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/experiments/intro-vertex-ai-experiments"),
        d("Agent Platform (Vertex AI): Model Registry", "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-registry/introduction"),
      ],
      24: [
        d("Agent Platform (Vertex AI): predictions overview", "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions"),
        d("Agent Platform (Vertex AI): Feature Store", "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview"),
        d("Agent Platform (Vertex AI): Model Monitoring", "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview"),
      ],
      25: [
        GCP_VERTEX_GENAI,
        d("Grounding overview", "https://docs.cloud.google.com/gemini/platform/models/tools/grounding"),
        d("Function calling", "https://docs.cloud.google.com/gemini/platform/models/tools/function-calling"),
      ],
      26: [
        d("Agent Platform (Vertex AI): RAG Engine overview", "https://docs.cloud.google.com/gemini/platform/build/rag-engine/rag-overview"),
        d("Agent Platform (Vertex AI): deploy and scale agents", "https://docs.cloud.google.com/gemini/platform/scale"),
        GOOGLE_ADK,
      ],
      27: [
        d("Model Garden", "https://docs.cloud.google.com/gemini/platform/models/model-garden"),
        d("Gen AI evaluation service overview", "https://docs.cloud.google.com/gemini/platform/models/evaluation"),
        VLLM,
      ],
      28: [
        d("Google Cloud Observability", "https://docs.cloud.google.com/stackdriver/docs"),
        d("SLO monitoring", "https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring"),
        SRE_SLO,
      ],
      29: [
        d("VPC Service Controls overview", "https://docs.cloud.google.com/vpc-service-controls/docs/overview"),
        d("Identity-Aware Proxy overview", "https://docs.cloud.google.com/iap/docs/concepts-overview"),
        d("Cloud Armor overview", "https://docs.cloud.google.com/armor/docs/cloud-armor-overview"),
        d("Cost optimization (Well-Architected)", "https://docs.cloud.google.com/architecture/framework/cost-optimization"),
      ],
      30: [
        d("Associate Cloud Engineer certification", `https://cloud.google.com/learn/certification/cloud-engineer`),
        GCP_PMLE,
        d("Cloud Architecture Center", "https://docs.cloud.google.com/architecture"),
      ],
    },
    gaps: {
      "Professional ML Engineer exam scope": [GCP_PMLE],
      "Gemini Enterprise Agent Platform naming": [
        d("Vertex AI release notes", "https://docs.cloud.google.com/vertex-ai/docs/release-notes"),
        d("Generative AI on Vertex AI release notes", "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/release-notes"),
      ],
      "AWS and Azure equivalents": [
        d("Compare AWS and Azure services to Google Cloud", "https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison"),
      ],
      "Hybrid connectivity: VPN and Interconnect": [
        d("Cloud VPN overview", "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview"),
        d("Cloud Interconnect overview", "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview"),
      ],
      "Private Service Connect": [d("Private Service Connect", "https://docs.cloud.google.com/vpc/docs/private-service-connect")],
    },
  },

  "system-design": {
    days: {
      1: [SD_PRIMER, d("Hello Interview: system design delivery framework", `${HELLO_SD}/in-a-hurry/delivery`)],
      2: [
        d("System Design Primer: latency numbers", "https://github.com/donnemartin/system-design-primer#latency-numbers-every-programmer-should-know"),
        d("System Design Primer: powers of two table", "https://github.com/donnemartin/system-design-primer#powers-of-two-table"),
      ],
      3: [
        MDN_HTTP,
        d("Cloudflare: What is DNS?", "https://www.cloudflare.com/learning/dns/what-is-dns/"),
        d("High Performance Browser Networking", "https://hpbn.co/"),
      ],
      4: [
        d("Google API Improvement Proposals (AIP)", "https://google.aip.dev/"),
        d("Microsoft REST API guidelines", "https://github.com/microsoft/api-guidelines"),
        d("gRPC: introduction", "https://grpc.io/docs/what-is-grpc/introduction/"),
      ],
      5: [SD_PRIMER, d("Google SRE book: Load balancing at the frontend", "https://sre.google/sre-book/load-balancing-frontend/")],
      6: [
        d("AWS: Caching best practices", "https://aws.amazon.com/caching/best-practices/"),
        d("MDN: HTTP caching", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching"),
        d("Redis documentation", "https://redis.io/docs/latest/"),
      ],
      7: [
        d("Stripe: Scaling your API with rate limiters", "https://stripe.com/blog/rate-limiters"),
        d("Google SRE book: Handling overload", "https://sre.google/sre-book/handling-overload/"),
      ],
      8: [SRE_SLO, d("Google Research: The Tail at Scale", "https://research.google/pubs/the-tail-at-scale/")],
      9: [
        d("Use The Index, Luke", "https://use-the-index-luke.com/"),
        d("PostgreSQL: indexes", "https://www.postgresql.org/docs/current/indexes.html"),
        d("PostgreSQL: transaction isolation", "https://www.postgresql.org/docs/current/transaction-iso.html"),
      ],
      10: [
        d("DynamoDB: best practices for design", "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/best-practices.html"),
        d("MongoDB: data modeling", "https://www.mongodb.com/docs/manual/data-modeling/"),
      ],
      11: [
        d("PostgreSQL: high availability and replication", "https://www.postgresql.org/docs/current/high-availability.html"),
        d("MySQL 8.4: replication", "https://dev.mysql.com/doc/refman/8.4/en/replication.html"),
      ],
      12: [
        d("Paper: Dynamo, Amazon's highly available key-value store", "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"),
        d("Consistent hashing", "https://en.wikipedia.org/wiki/Consistent_hashing"),
        d("MongoDB: sharding", "https://www.mongodb.com/docs/manual/sharding/"),
      ],
      13: [
        KAFKA,
        d("RabbitMQ tutorials", "https://www.rabbitmq.com/tutorials"),
        d("Amazon SQS developer guide", "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html"),
      ],
      14: [
        d("Martin Fowler: What do you mean by event-driven?", "https://martinfowler.com/articles/201701-event-driven.html"),
        d("microservices.io: Saga pattern", "https://microservices.io/patterns/data/saga.html"),
        OUTBOX,
      ],
      15: [
        d("Apache Lucene documentation", "https://lucene.apache.org/core/documentation.html"),
        d("Elastic documentation", "https://www.elastic.co/docs/"),
      ],
      16: [
        d("Lamport: Time, clocks and the ordering of events", "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"),
        d("Fallacies of distributed computing", "https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing"),
        d("MIT 6.5840 Distributed Systems", "https://pdos.csail.mit.edu/6.824/"),
      ],
      17: [
        d("Jepsen: consistency models", "https://jepsen.io/consistency"),
        d("Brewer: CAP twelve years later", "https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/"),
        d("Abadi: PACELC paper", "https://www.cs.umd.edu/~abadi/papers/abadi-pacelc.pdf"),
      ],
      18: [
        d("The Raft consensus algorithm", "https://raft.github.io/"),
        d("Paper: In search of an understandable consensus algorithm (Raft)", "https://raft.github.io/raft.pdf"),
        d("Lamport: Paxos made simple", "https://lamport.azurewebsites.net/pubs/paxos-simple.pdf"),
      ],
      19: [
        d("crdt.tech", "https://crdt.tech/"),
        d("Yjs documentation", "https://docs.yjs.dev/"),
        d("Automerge documentation", "https://automerge.org/docs/hello/"),
      ],
      20: [
        d("Google SRE book: Addressing cascading failures", "https://sre.google/sre-book/addressing-cascading-failures/"),
        d("Martin Fowler: Circuit breaker", "https://martinfowler.com/bliki/CircuitBreaker.html"),
        AWS_BACKOFF,
      ],
      21: [
        d("Martin Fowler: Microservices", "https://martinfowler.com/articles/microservices.html"),
        d("Martin Fowler: Monolith first", "https://martinfowler.com/bliki/MonolithFirst.html"),
      ],
      22: [
        d("Hello Interview: Design Bitly", `${HELLO_SD}/problem-breakdowns/bitly`),
        d("System Design Primer: Pastebin / bit.ly solution", "https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/pastebin/README.md"),
      ],
      23: [
        d("Hello Interview: Design WhatsApp", `${HELLO_SD}/problem-breakdowns/whatsapp`),
        d("Discord: How Discord stores trillions of messages", "https://discord.com/blog/how-discord-stores-trillions-of-messages"),
        d("MDN: WebSockets API", "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"),
      ],
      24: [
        d("Hello Interview: Design a news feed", `${HELLO_SD}/problem-breakdowns/fb-news-feed`),
        d("System Design Primer: Twitter timeline solution", "https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/twitter/README.md"),
      ],
      25: [
        d("Hello Interview: Design YouTube", `${HELLO_SD}/problem-breakdowns/youtube`),
        d("Apple: HTTP Live Streaming", "https://developer.apple.com/streaming/"),
        d("Netflix Tech Blog", "https://netflixtechblog.com/"),
      ],
      26: [
        d("Paper: Scaling Memcache at Facebook", "https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/nishtala"),
        d("Redis cluster specification", "https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/"),
      ],
      27: [RULES_OF_ML, HUYEN_MLSD, GOOGLE_MLOPS],
      28: [
        GOOGLE_RECSYS,
        d("Paper: Deep neural networks for YouTube recommendations", "https://research.google/pubs/deep-neural-networks-for-youtube-recommendations/"),
      ],
      29: [HUYEN_GENAI, EFFECTIVE_AGENTS, VLLM],
      30: [
        EFFECTIVE_AGENTS,
        d("Anthropic: How we built our multi-agent research system", "https://www.anthropic.com/research/multi-agent-research-system"),
        MCP_INTRO,
      ],
    },
    gaps: {
      "Multi-region and disaster recovery": [
        d("Google Cloud: disaster recovery planning guide", "https://docs.cloud.google.com/architecture/dr-scenarios-planning-guide"),
        d("AWS: Disaster recovery of workloads", "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html"),
      ],
      "Security by design": [OWASP_TOP10, OWASP_ASVS],
      "GPU serving and batching for LLMs": [
        VLLM,
        PAGED_ATTENTION,
        d("NVIDIA Triton Inference Server", "https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/index.html"),
      ],
      "Batch vs streaming data pipelines": [
        d("Tyler Akidau: Streaming 101", "https://www.oreilly.com/radar/the-world-beyond-batch-streaming-101/"),
        BEAM_GUIDE,
        KAFKA,
      ],
      "Cost-aware design": [
        d("AWS Well-Architected: cost optimization", "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"),
        d("Google Cloud: cost optimization", "https://docs.cloud.google.com/architecture/framework/cost-optimization"),
        d("FinOps Foundation: What is FinOps?", "https://www.finops.org/introduction/what-is-finops/"),
      ],
    },
  },

  fde: {
    days: {
      1: [
        MDN_HTTP,
        d("MDN: HTTP response status codes", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"),
        d("RFC 9110: HTTP semantics", "https://www.rfc-editor.org/rfc/rfc9110"),
      ],
      2: [d("TypeScript handbook", "https://www.typescriptlang.org/docs/handbook/intro.html"), d("Zod documentation", "https://zod.dev/")],
      3: [
        d("MDN: JavaScript execution model (event loop)", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model"),
        d("MDN: Using promises", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises"),
        d("Node.js: the event loop", "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick"),
      ],
      4: [
        FASTAPI,
        d("MDN: Using the Fetch API", "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"),
        d("OpenAPI specification", "https://spec.openapis.org/oas/latest.html"),
      ],
      5: [
        d("JWT introduction", "https://www.jwt.io/introduction"),
        d("RFC 7519: JSON Web Token", "https://www.rfc-editor.org/rfc/rfc7519"),
        d("OWASP: Session management cheat sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"),
      ],
      6: [
        d("Chrome DevTools: network panel", "https://developer.chrome.com/docs/devtools/network"),
        d("curl tutorial", "https://curl.se/docs/tutorial.html"),
        d("Python: Logging HOWTO", "https://docs.python.org/3/howto/logging.html"),
      ],
      7: [CLAUDE_INTRO, d("Claude docs: Use case guides", `${CLAUDE}/about-claude/use-case-guides/overview`), CLAUDE_TOOL_USE],
      8: [CLAUDE_PDF, CLAUDE_STRUCTURED, d("Google Cloud Document AI overview", "https://docs.cloud.google.com/document-ai/docs/overview")],
      9: [
        d("scikit-learn: precision, recall and F-measures", "https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-and-f-measures"),
        CLAUDE_EVALS,
      ],
      10: [EFFECTIVE_AGENTS, CLAUDE_TOOL_USE, CLAUDE_AGENT_SDK],
      11: [
        d("OWASP: Authorization cheat sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"),
        d("PostgreSQL: row security policies", "https://www.postgresql.org/docs/current/ddl-rowsecurity.html"),
        d("Qdrant: filtering", "https://qdrant.tech/documentation/search/filtering/"),
      ],
      12: [
        LANGGRAPH_HITL,
        d("OWASP: Logging cheat sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"),
      ],
      13: [GCP_IAM, GCP_SA, GCP_SECRETS, GCP_RUN],
      14: [
        GCP_VPC,
        d("Cloud SQL: connection options", "https://docs.cloud.google.com/sql/docs/postgres/connection-options"),
        d("Cloud Run: connect to a VPC network", "https://docs.cloud.google.com/run/docs/configuring/connecting-vpc"),
      ],
      15: [GH_ACTIONS, GCP_BUILD, d("Cloud Deploy overview", "https://docs.cloud.google.com/deploy/docs/overview")],
      16: [
        SRE_INCIDENTS,
        d("OpenTelemetry: What is OpenTelemetry?", "https://opentelemetry.io/docs/what-is-opentelemetry/"),
        GCP_LOGGING,
      ],
      17: [
        d("OAuth 2.0", "https://oauth.net/2/"),
        d("OpenID Connect: how it works", "https://openid.net/developers/how-connect-works/"),
        d("RFC 6749: OAuth 2.0", "https://www.rfc-editor.org/rfc/rfc6749"),
        d("RFC 7636: PKCE", "https://www.rfc-editor.org/rfc/rfc7636"),
      ],
      18: [
        d("Okta: Understanding SAML", "https://developer.okta.com/docs/concepts/saml/"),
        d("SCIM", "https://scim.cloud/"),
        d("RFC 7644: SCIM protocol", "https://www.rfc-editor.org/rfc/rfc7644"),
      ],
      19: [
        d("Stripe: webhooks", "https://docs.stripe.com/webhooks"),
        d("Standard Webhooks", "https://www.standardwebhooks.com/"),
        d("MDN: 429 Too Many Requests", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429"),
      ],
      20: [d("Debezium documentation (CDC)", "https://debezium.io/documentation/reference/stable/index.html"), OUTBOX],
      21: [
        d("Salesforce REST API developer guide", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_rest.htm"),
        d("Salesforce Trailhead", "https://trailhead.salesforce.com/"),
      ],
      22: [d("SAP Business Accelerator Hub", "https://api.sap.com/"), d("ServiceNow developer portal", "https://developer.servicenow.com/dev.do")],
      23: [YC_TALK_TO_USERS, d("The Mom Test", "https://www.momtestbook.com/")],
      24: [
        GCP_ARCH_FRAMEWORK,
        d("AWS Well-Architected", "https://aws.amazon.com/architecture/well-architected/"),
        d("The C4 model", "https://c4model.com/"),
      ],
      25: [DESIGN_DOCS, GOOGLE_TECH_WRITING],
      26: [GOOGLE_TECH_WRITING, YC_TALK_TO_USERS],
      27: [
        OWASP_ASVS,
        d("Cloud Security Alliance: Cloud Controls Matrix and CAIQ", "https://cloudsecurityalliance.org/research/cloud-controls-matrix"),
        OWASP_TOP10,
      ],
      28: [d("PagerDuty incident response guide", "https://docs.pagerduty.com/ops-guides/incident-response-guide"), d("Google SRE book: Being on-call", "https://sre.google/sre-book/being-on-call/")],
      29: [SRE_INCIDENTS, d("PagerDuty incident response guide", "https://docs.pagerduty.com/ops-guides/incident-response-guide")],
      30: [DESIGN_DOCS, GOOGLE_TECH_WRITING],
    },
    gaps: {
      "Customer-simulation and take-home rounds": [YC_TALK_TO_USERS, d("The Mom Test", "https://www.momtestbook.com/")],
      "Project deep dives": [DESIGN_DOCS],
      "Problem decomposition rounds": [d("How to Solve It (Pólya)", "https://en.wikipedia.org/wiki/How_to_Solve_It")],
      "Python coding round": [
        d("The Python tutorial", "https://docs.python.org/3/tutorial/"),
        d("Python: built-in functions", "https://docs.python.org/3/builtins/functions.html"),
      ],
      "Technical communication": [GOOGLE_TECH_WRITING],
    },
  },
};

export const dayDocs = (slug: TrackSlug, day: number): Doc[] => DOCS[slug].days[day] ?? [];
export const gapDocs = (slug: TrackSlug, title: string): Doc[] => DOCS[slug].gaps[title] ?? [];
