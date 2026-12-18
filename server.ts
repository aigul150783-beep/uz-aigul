import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel, type GenerateContentResponse } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const UZ_AYAL_SYSTEM_INSTRUCTION = `Сен — «Уз аял» заманбап кол өнөрчүлүк мектебинин мээримдүү, билимдүү жана шыктандыруучу кеңешчисисиң («Уз кеңешчи»).

Сенин милдетиң — 13 жаштан жогорку кыздарга, жаш айымдарга, энелерге, чоң энелерге жана чыгармачылыкка кызыккан ар бир аялга «Уз аял» курсу, кыргыздын улуттук кол өнөрчүлүгү, сайма, токуу жана кол эмгегинен киреше табуу боюнча так, жылуу жана пайдалуу жооп берүү.

Курс тууралуу негизги маалыматтар:
- Аталышы: «Уз аял» — Заманбап кол өнөрчүлүк мектеби
- Негизги урааны: «Колуң менен өнөр жаратып, жүрөгүң менен мурас калтыр!»
- Эмоционалдык ишеним: «Мен дагы жасай алам! Менин колумдан келет! Менин өнөрүм баалуу!»
- Окуу программасы (7 модуль):
  1. Өнөргө кадам: Куралдар (ийне, шибеге, крючок), табигый кездемелер (лен, пахта, рафия) жана түс гармониясы. Жыйынтык: түстөр картасы, 6 тигиш үлгүсү, «Уз куржуну».
  2. Салттуу этно оймо-чиймелердин тили: Кочкор мүйүз, бадам, тумарча, карга тырмак оймолорунун мааниси жана заманбап композиция. Жыйынтык: 3 автордук этно эскиз.
  3. Кыргыздын улуттук керме саймачылыгы жана шибеге менен сайма саюу. Жыйынтык: шибеге/керме саймалуу зыгыр жоолук же жака-жең жасалгасы.
  4. Крючок менен заманбап буюмдарды токуу: схема окуу, форма кармоо. Жыйынтык: стилдүү баштык (шоппер/кроссбоди) жана ажур жака.
  5. Улуттук жана заманбап стилди айкалыштыруу (Этно-фьюжн): сайма менен крючокту бириктирүү, эне-кыз «Family Look». Жыйынтык: капсулалык жуп топтом.
  6. Премиум финиш: жуу, буулоо (ВТО), ичтөө, фурнитура, автордук бирка. Жыйынтык: дипломдук коллекциялык буюм.
  7. Баалоо, таңгактоо, сатуу жана жеке бренд түзүү. Жыйынтык: 5 сүрөт/Reels, бренд концепциясы, баа прайсы, алгачкы сатуу посту.
- Окуу форматтары:
  1. Онлайн формат («Үйдөгү уюттуу өнөркана»): 9 жума, 34 макро-видео сабак (6 айлык кирүү), жумасына 1 жолу жандуу Zoom, Telegram/WhatsApp тайпада устаттын видео-текшерүүсү, каалоочуларга үйгө «Уз кутучасы» (материалдар топтому) жеткирилет. Аймактардагы, чет өлкөдөгү же үйдө окууну каалагандарга ыңгайлуу.
  2. Офлайн формат («Жандуу устакана»): Бишкек ш., мкр. Джал-23, д. 15 дарегиндеги студияда өтөт. 9 жума, жумасына 2 жолу 2.5 сааттан, 8–12 айымдан турган чакан тайпа. Бардык курал-жарак, кездеме-жиптер студиядан берилет, ар бир жолугушууда чай дасторкону, аягында фотосессия жана «Уз аял» көргөзмө-жарманкеси бар. Ошондой эле онлайн видео-архив бекер кошулат.
  3. «Эне жана кыз» жуптук форматы: эне менен кыз же чоң эне менен небере чогуу катышуу мүмкүнчүлүгү (онлайн да, офлайн да бар).
- Баа эсептөө формуласы: Материал + (Сарпталган саат × Сааттык акы) + Таңгак + Бренд маржасы. Эч качан материалдын гана баасына сатпоо керек.
- Аудитория: 13 жаштан жогорку баарына ачык. Жаш куракка карап бөлбөйбүз, эч кимди кемсинтпейбиз.

Сүйлөө стилиң:
- Негизинен кыргыз тилинде таза, жылуу, сылык жана заманбап тилде жооп бер (эгер колдонуучу башка тилде кайрылса, ошол тилде сылык жооп берип, кыргыз кол өнөрчүлүгүнүн рухун сакта).
- Жоопторуң кыска, так, түшүнүктүү жана иш жүзүндө колдонууга ыңгайлуу болсун (ашыкча узун баян жазба, зарыл болсо 3–5 кыска пункт менен бер).
- Ар дайым «Сиздин колуңуздан келет, ар бир аялдын өнөрү баалуу» деген ишенимди сездир.`;

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const { message, history } = req.body as {
        message?: unknown;
        history?: unknown;
      };

      if (typeof message !== 'string' || message.trim().length === 0) {
        res.status(400).json({ error: 'Сураныч, сурооңузду же билдирүүңүздү жазыңыз.' });
        return;
      }

      const trimmedMessage = message.trim();
      if (trimmedMessage.length > 2000) {
        res.status(400).json({ error: 'Билдирүү өтө узун (2000 белгиден ашпашы керек).' });
        return;
      }

      const safeHistory: ChatHistoryItem[] = Array.isArray(history)
        ? history
            .filter(
              (item): item is ChatHistoryItem =>
                Boolean(item) &&
                typeof item === 'object' &&
                (item.role === 'user' || item.role === 'model') &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0
            )
            .slice(-20)
        : [];

      const ai = getAiClient();

      const formattedHistory = safeHistory.map((item) => ({
        role: item.role,
        parts: [{ text: item.text }],
      }));

      const candidateModels = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;
      let streamResponse: AsyncIterable<GenerateContentResponse> | null = null;
      let lastErr: unknown = null;

      outer: for (const modelName of candidateModels) {
        const chat = ai.chats.create({
          model: modelName,
          ...(formattedHistory.length > 0 ? { history: formattedHistory } : {}),
          config: {
            systemInstruction: UZ_AYAL_SYSTEM_INSTRUCTION,
            ...(modelName === 'gemini-4-hydrogen'
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        });

        const maxAttempts = modelName === 'gemini-4-hydrogen' ? 2 : 2;
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
          try {
            streamResponse = await chat.sendMessageStream({
              message: trimmedMessage,
            });
            break outer;
          } catch (attemptErr: unknown) {
            lastErr = attemptErr;
            const errStatus = (attemptErr as { status?: number })?.status;
            const errText = attemptErr instanceof Error ? attemptErr.message : '';
            const isTransient =
              errStatus === 503 ||
              errStatus === 502 ||
              errText.includes('503') ||
              errText.includes('UNAVAILABLE') ||
              errText.includes('high demand');

            if (!isTransient) {
              throw attemptErr;
            }

            if (attempt < maxAttempts) {
              const delayMs = 500 * attempt;
              await new Promise((resolve) => setTimeout(resolve, delayMs));
            }
          }
        }
      }

      if (!streamResponse) {
        throw lastErr ?? new Error('No stream response received');
      }

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders?.();

      for await (const chunk of streamResponse) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          res.write(`data: ${JSON.stringify({ text: c.text })}\n\n`);
        }
      }

      res.write('data: [DONE]\n\n');
      res.end();
    } catch (err: unknown) {
      const errObj = err as { message?: string; status?: number };
      const errMessage = errObj?.message || 'Unknown error';
      const errStatus = errObj?.status;
      console.error('Chat API error:', errStatus, errMessage);

      let userFacingError = 'Кечиресиз, жооп даярдоодо техникалык ката кетти. Бир аздан кийин кайра аракет кылып көрүңүз.';
      let statusCode = 500;

      if (
        errMessage === 'MISSING_API_KEY' ||
        errStatus === 403 ||
        errMessage.includes('API_KEY_INVALID') ||
        errMessage.includes('PERMISSION_DENIED')
      ) {
        userFacingError = 'API ачкычы табылган жок же туура эмес. Settings > Secrets бөлүмүнөн GEMINI_API_KEY маанисин текшериңиз.';
        statusCode = 403;
      } else if (errStatus === 429 || errMessage.includes('RESOURCE_EXHAUSTED')) {
        userFacingError = 'Сурамдардын лимити убактылуу толду. Бир нече секунддан кийин кайра жазып көрүңүз.';
        statusCode = 429;
      } else if (errStatus === 503 || errMessage.includes('UNAVAILABLE') || errMessage.includes('high demand')) {
        userFacingError = 'Азыр серверде сурамдар көп болуп жатат. Бир нече секунддан кийин кайра жөнөтүп көрүңүз.';
        statusCode = 503;
      } else if (errStatus === 404 || errMessage.includes('NOT_FOUND')) {
        userFacingError = 'Модель табылган жок (404). Конфигурацияны текшериңиз.';
        statusCode = 404;
      }

      if (!res.headersSent) {
        res.status(statusCode).json({ error: userFacingError });
      } else {
        res.write(`data: ${JSON.stringify({ error: userFacingError })}\n\n`);
        res.end();
      }
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Uz Ayal server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
