

import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import * as T from '../types';
import { PlusIcon, TrashIcon } from './icons/Icons';
import { t } from '../i18n/ru';

interface SectionEditorProps {
    sectionType: T.TestSection;
    initialContent: any | null;
    editingSection: T.TestVariantSection | null;
    onUpdateSection: (updatedSection: T.TestVariantSection) => void;
}

// Reusable Form Components
const FormRow: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => <div className={`grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-2 md:gap-4 items-start mb-3 ${className}`}>{children}</div>;
const FormLabel: React.FC<{ htmlFor?: string, text: string, className?: string }> = ({ htmlFor, text, className = '' }) => <label htmlFor={htmlFor} className={`block text-sm font-medium text-gray-700 md:text-right pt-2 ${className}`}>{text}</label>;
const TextInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => <input {...props} className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${props.className}`} />;
const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => <textarea {...props} rows={props.rows || 4} className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${props.className}`} />;
const SmallButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, ...props }) => <button {...props} className={`px-2 py-1 text-xs font-medium text-white rounded shadow-sm transition-colors ${props.className}`}>{children}</button>;

const SectionEditor: React.FC<SectionEditorProps> = ({ sectionType, initialContent, editingSection, onUpdateSection }) => {
    const [content, setContent] = React.useState<any>(initialContent);

    // This effect ensures that if the parent passes a new initialContent (e.g., from AI generation),
    // the editor's internal state is updated.
    React.useEffect(() => {
        setContent(initialContent);
    }, [initialContent]);

    if (!content) {
        return <div className="text-center p-8 bg-white rounded-lg shadow-sm">{t('editorStartPrompt')}</div>;
    }

    const handleContentChange = (newContent: any) => {
        setContent(newContent);
        if (editingSection) {
            onUpdateSection({ ...editingSection, content: newContent });
        }
    };
    
    const editors: { [key: string]: React.FC<any> } = {
        'lesen1': Lesen1Editor,
        'lesen2': Lesen2Editor,
        'lesen3': Lesen3Editor,
        'lesen4': Lesen4Editor,
        'lesen_schreiben1': LesenSchreiben1Editor,
        'horen1': Horen1Editor,
        'horen2': Horen2Editor,
        'horen3': Horen3Editor,
        'horen4': Horen4Editor,
        'horen_schreiben1': HorenSchreiben1Editor,
        'sprachbausteine1': Sprachbausteine1Editor,
        'sprachbausteine2': Sprachbausteine2Editor,
        'schreiben': SchreibenEditor,
    };

    const EditorComponent = editors[sectionType.id];
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-4 border-b pb-2">{t('editContent')}: {sectionType.title}</h3>
            {EditorComponent ? (
                <EditorComponent content={content} onContentChange={handleContentChange} />
            ) : (
                <p className="text-red-500">{t('editorNotImplemented', { sectionId: sectionType.id })}</p>
            )}
        </div>
    );
};

// --- DYNAMIC ITEM MANAGEMENT ---
const SubSection: React.FC<{title: string, onRemove?: () => void, children: React.ReactNode}> = ({title, onRemove, children}) => (
    <div className="p-3 border rounded-md mb-3 bg-gray-50 relative">
        <div className="flex justify-between items-center mb-2 border-b pb-2">
            <h4 className="font-semibold text-gray-800">{title}</h4>
            {onRemove && <SmallButton onClick={onRemove} className="bg-red-500 hover:bg-red-600"><TrashIcon className="h-4 w-4"/></SmallButton>}
        </div>
        {children}
    </div>
);

// --- AUDIO UPLOAD COMPONENT ---
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const AudioTranscriptEditor: React.FC<{
    transcriptSource: T.TranscriptSource;
    onTranscriptChange: (ts: T.TranscriptSource) => void;
}> = ({ transcriptSource, onTranscriptChange }) => {
    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            try {
                const dataUrl = await fileToBase64(file);
                onTranscriptChange({ type: 'audio', dataUrl, fileName: file.name });
            } catch (error) {
                console.error("Error reading file:", error);
                alert(t('errorReadingFile'));
            }
        }
    };
    
    const removeAudio = () => {
        onTranscriptChange({ type: 'text', value: '' });
    };

    return (
        <div className="space-y-2">
            {transcriptSource.type === 'audio' ? (
                <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                        <span className="font-medium text-sm">{transcriptSource.fileName}</span>
                        <SmallButton onClick={removeAudio} className="bg-gray-500 hover:bg-gray-600">{t('remove')}</SmallButton>
                    </div>
                    <audio controls src={transcriptSource.dataUrl} className="w-full"></audio>
                </div>
            ) : (
                <TextArea
                    value={transcriptSource.value}
                    onChange={e => onTranscriptChange({ type: 'text', value: e.target.value })}
                    placeholder={t('transcriptPlaceholder')}
                    rows={4}
                />
            )}
            <div className="text-sm text-gray-500 text-center my-1">{t('or').toUpperCase()}</div>
            <div>
                 <label className="w-full text-center cursor-pointer bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium py-2 px-4 rounded-md border border-blue-200 block">
                    {t('uploadAudioFile')}
                    <input type="file" accept="audio/*" onChange={handleFileChange} className="hidden" />
                </label>
            </div>
        </div>
    );
};


// --- SPECIFIC EDITOR COMPONENTS ---

const Lesen1Editor: React.FC<{ content: T.GeneratedLesen1, onContentChange: (c: T.GeneratedLesen1) => void }> = ({ content, onContentChange }) => {
    
    const handleArrayChange = (arrayName: 'people' | 'articles', index: number, field: string, value: string | number) => {
        const newArray = [...content[arrayName]];
        (newArray[index] as any)[field] = value;
        onContentChange({...content, [arrayName]: newArray});
    };

    const handleAddItem = (arrayName: 'people' | 'articles') => {
        if (arrayName === 'people') {
            const newId = content.people.length > 0 ? Math.max(...content.people.map(p => p.id)) + 1 : 1;
            onContentChange({...content, people: [...content.people, {id: newId, description: ''}]});
        } else {
            const newId = String.fromCharCode(97 + content.articles.length); // a, b, c...
            onContentChange({...content, articles: [...content.articles, {id: newId, title: '', summary: ''}]});
        }
    };
    
    const handleRemoveItem = (arrayName: 'people' | 'articles', index: number) => {
        const newArray = [...content[arrayName]];
        newArray.splice(index, 1);
        onContentChange({...content, [arrayName]: newArray});
    };
    
    const handleSolutionChange = (personId: string, articleId: string) => {
        onContentChange({...content, solutions: {...content.solutions, [personId]: articleId}});
    };
    
    const handleExplanationChange = (personId: string, explanation: string) => {
        onContentChange({...content, explanations: {...(content.explanations || {}), [personId]: explanation}});
    };

    return (
        <div className="space-y-6">
            <div>
                <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold">{t('people')}</h4>
                    <SmallButton onClick={() => handleAddItem('people')} className="bg-blue-500 hover:bg-blue-600 flex items-center"><PlusIcon className="h-4 w-4 mr-1"/>{t('addPerson')}</SmallButton>
                </div>
                {content.people.map((p, index) => (
                    <SubSection key={`person-${index}`} title={`${t('person')} ${p.id}`} onRemove={() => handleRemoveItem('people', index)}>
                        <FormRow><FormLabel htmlFor={`p-id-${index}`} text="ID" /><TextInput type="number" id={`p-id-${index}`} value={p.id} onChange={e => handleArrayChange('people', index, 'id', parseInt(e.target.value, 10))} /></FormRow>
                        <FormRow><FormLabel htmlFor={`p-desc-${index}`} text={t('description')} /><TextArea id={`p-desc-${index}`} value={p.description} onChange={e => handleArrayChange('people', index, 'description', e.target.value)} /></FormRow>
                    </SubSection>
                ))}
            </div>
             <div>
                <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold">{t('articles')}</h4>
                    <SmallButton onClick={() => handleAddItem('articles')} className="bg-blue-500 hover:bg-blue-600 flex items-center"><PlusIcon className="h-4 w-4 mr-1"/>{t('addArticle')}</SmallButton>
                </div>
                {content.articles.map((a, index) => (
                    <SubSection key={`article-${index}`} title={`${t('article')} ${a.id}`} onRemove={() => handleRemoveItem('articles', index)}>
                        <FormRow><FormLabel htmlFor={`a-title-${index}`} text={t('title')} /><TextInput id={`a-title-${index}`} value={a.title} onChange={e => handleArrayChange('articles', index, 'title', e.target.value)} /></FormRow>
                        <FormRow><FormLabel htmlFor={`a-summary-${index}`} text={t('summary')} /><TextArea id={`a-summary-${index}`} value={a.summary} onChange={e => handleArrayChange('articles', index, 'summary', e.target.value)} /></FormRow>
                    </SubSection>
                ))}
            </div>
            <div>
                <h4 className="font-semibold mb-2">{t('solutionsAndExplanations')}</h4>
                {content.people.map(p => (
                     <SubSection key={`sol-${p.id}`} title={`${t('solutionFor')} ${t('person')} ${p.id}`}>
                        <FormRow>
                            <FormLabel text={t('solution')} />
                            <select value={content.solutions[p.id] || ''} onChange={e => handleSolutionChange(String(p.id), e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm">
                                <option value="" disabled>{t('selectArticle')}</option>
                                {content.articles.map(a => <option key={a.id} value={a.id}>{a.id}</option>)}
                                <option value="x">x ({t('noMatch')})</option>
                            </select>
                        </FormRow>
                        <FormRow>
                            <FormLabel text={t('explanation')} />
                            <TextArea value={content.explanations?.[p.id] || ''} onChange={e => handleExplanationChange(String(p.id), e.target.value)} rows={2} placeholder={t('explanationPlaceholder')} />
                        </FormRow>
                    </SubSection>
                ))}
            </div>
        </div>
    );
};

const SchreibenEditor: React.FC<{ content: T.GeneratedSchreiben, onContentChange: (c: T.GeneratedSchreiben) => void }> = ({ content, onContentChange }) => {
    const handleChange = (thema: 'A' | 'B', field: 'title' | 'description', value: string) => {
        if (thema === 'A') onContentChange({ ...content, themaA: { ...content.themaA, [field]: value } });
        else onContentChange({ ...content, themaB: { ...content.themaB, [field]: value } });
    };
    return (
        <div className="space-y-6">
            <SubSection title={`${t('topic')} A`}><FormRow><FormLabel htmlFor="themaA-title" text={t('title')} /><TextInput id="themaA-title" value={content.themaA.title} onChange={e => handleChange('A', 'title', e.target.value)} /></FormRow><FormRow><FormLabel htmlFor="themaA-desc" text={t('description')} /><TextArea id="themaA-desc" value={content.themaA.description} onChange={e => handleChange('A', 'description', e.target.value)} /></FormRow></SubSection>
            <SubSection title={`${t('topic')} B`}><FormRow><FormLabel htmlFor="themaB-title" text={t('title')} /><TextInput id="themaB-title" value={content.themaB.title} onChange={e => handleChange('B', 'title', e.target.value)} /></FormRow><FormRow><FormLabel htmlFor="themaB-desc" text={t('description')} /><TextArea id="themaB-desc" value={content.themaB.description} onChange={e => handleChange('B', 'description', e.target.value)} /></FormRow></SubSection>
        </div>
    )
};

const QuestionEditor: React.FC<{
    questions: (T.RichtigFalschQuestion | T.MultipleChoiceQuestion)[],
    onQuestionsChange: (qs: any[]) => void
}> = ({ questions, onQuestionsChange }) => {
    const handleQuestionChange = (qIndex: number, field: string, value: any) => {
        const newQuestions = [...questions];
        (newQuestions[qIndex] as any)[field] = value;
        onQuestionsChange(newQuestions);
    };

    const handleQuestionTypeChange = (qIndex: number, type: 'richtig_falsch' | 'multiple_choice') => {
        const newQuestions = [...questions];
        const oldQuestion = newQuestions[qIndex];
        if (oldQuestion.type === type) return;

        if (type === 'multiple_choice') {
            const newQuestion: T.MultipleChoiceQuestion = { id: oldQuestion.id, question: oldQuestion.question, type, options: [{id:'a', text:''}, {id:'b', text:''}, {id:'c', text:''}], solution: 'a' };
            newQuestions[qIndex] = newQuestion;
        } else {
             const newQuestion: T.RichtigFalschQuestion = { id: oldQuestion.id, question: oldQuestion.question, type, solution: 'richtig' };
             newQuestions[qIndex] = newQuestion;
        }
        onQuestionsChange(newQuestions);
    };

    const handleOptionChange = (qIndex: number, oIndex: number, value: string) => {
        const newQuestions = [...questions];
        const question = newQuestions[qIndex] as T.MultipleChoiceQuestion;
        question.options[oIndex].text = value;
        onQuestionsChange(newQuestions);
    };
    
    const addQuestion = () => {
        const newId = questions.length > 0 ? Math.max(...questions.map(q => q.id)) + 1 : 1;
        const newQuestion: T.RichtigFalschQuestion = { id: newId, question: "", type: 'richtig_falsch', solution: 'richtig' };
        onQuestionsChange([...questions, newQuestion]);
    };
    
    const removeQuestion = (qIndex: number) => {
        const newQuestions = [...questions];
        newQuestions.splice(qIndex, 1);
        onQuestionsChange(newQuestions);
    };

    return (
        <div>
             <div className="flex justify-between items-center mt-6 mb-2">
                <h4 className="font-semibold">{t('questions')}</h4>
                <SmallButton onClick={addQuestion} className="bg-blue-500 hover:bg-blue-600 flex items-center"><PlusIcon className="h-4 w-4 mr-1"/>{t('addQuestion')}</SmallButton>
            </div>
            {questions.map((q, qIndex) => (
                <SubSection key={`q-${qIndex}`} title={`${t('question')} ${q.id}`} onRemove={() => removeQuestion(qIndex)}>
                    <FormRow><FormLabel htmlFor={`q-id-${qIndex}`} text="ID" /><TextInput type="number" id={`q-id-${qIndex}`} value={q.id} onChange={e => handleQuestionChange(qIndex, 'id', parseInt(e.target.value, 10))} /></FormRow>
                    <FormRow><FormLabel htmlFor={`q-text-${qIndex}`} text={t('questionText')}/><TextArea id={`q-text-${qIndex}`} value={q.question} onChange={e => handleQuestionChange(qIndex, 'question', e.target.value)} rows={2} /></FormRow>
                    <FormRow><FormLabel htmlFor={`q-type-${qIndex}`} text={t('type')}/><select value={q.type} onChange={e => handleQuestionTypeChange(qIndex, e.target.value as any)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"><option value="richtig_falsch">{t('trueFalse')}</option><option value="multiple_choice">{t('multipleChoice')}</option></select></FormRow>
                    {q.type === 'richtig_falsch' && <FormRow><FormLabel text={t('solution')} /><div>{['richtig', 'falsch'].map(s => <label key={s} className="mr-4"><input type="radio" value={s} checked={q.solution === s} onChange={e => handleQuestionChange(qIndex, 'solution', e.target.value)} className="mr-1"/>{t(s)}</label>)}</div></FormRow>}
                    {q.type === 'multiple_choice' && (
                        <>
                            {(q as T.MultipleChoiceQuestion).options.map((opt, oIndex) => (
                                <FormRow key={opt.id}><FormLabel htmlFor={`q-${qIndex}-opt-${opt.id}`} text={`${t('option')} ${opt.id}`}/><TextInput id={`q-${qIndex}-opt-${opt.id}`} value={opt.text} onChange={e => handleOptionChange(qIndex, oIndex, e.target.value)} /></FormRow>
                            ))}
                            <FormRow><FormLabel text={t('solution')}/><select value={q.solution} onChange={e => handleQuestionChange(qIndex, 'solution', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm">{(q as T.MultipleChoiceQuestion).options.map(o => <option key={o.id} value={o.id}>{o.id}</option>)}</select></FormRow>
                        </>
                    )}
                    <FormRow>
                        <FormLabel htmlFor={`q-expl-${qIndex}`} text={t('explanation')} />
                        <TextArea id={`q-expl-${qIndex}`} value={q.explanation || ''} onChange={e => handleQuestionChange(qIndex, 'explanation', e.target.value)} rows={2} placeholder={t('explanationPlaceholder')}/>
                    </FormRow>
                </SubSection>
            ))}
        </div>
    );
};

const GenericTextAndQuestionsEditor: React.FC<{ 
    content: { questions: (T.RichtigFalschQuestion | T.MultipleChoiceQuestion)[] } & Record<string, any>, 
    onContentChange: (c: any) => void,
    fields: string[]
}> = ({ content, onContentChange, fields }) => {

    const handleFieldChange = (field: string, value: string) => {
        onContentChange({ ...content, [field]: value });
    };

    const handleQuestionsChange = (newQuestions: any[]) => {
        onContentChange({ ...content, questions: newQuestions });
    }

    const fieldLabels: Record<string, string> = {
        mainTitle: t('mainTitle'), textTitle: t('textTitle'), textContent: t('textContent'), protocolTitle: t('protocolTitle'), protocolContent: t('protocolContent'), 
        emailTo: t('to'), emailFrom: t('from'), emailSubject: t('subject'), emailBody: t('emailBody'), forwardingMessage: t('forwardingMessage'),
        title: t('title'), content: t('content')
    };

    return (
        <div className="space-y-4">
            {fields.map(field => (
                <FormRow key={field}>
                    <FormLabel htmlFor={field} text={fieldLabels[field] || field} />
                    {['textContent', 'protocolContent', 'emailBody', 'forwardingMessage', 'content'].includes(field) ? 
                        <TextArea id={field} value={(content as any)[field]} onChange={e => handleFieldChange(field, e.target.value)} rows={8}/> :
                        <TextInput id={field} value={(content as any)[field]} onChange={e => handleFieldChange(field, e.target.value)} />
                    }
                </FormRow>
            ))}
            <QuestionEditor questions={content.questions} onQuestionsChange={handleQuestionsChange} />
        </div>
    );
};


const Lesen2Editor: React.FC<{ content: T.GeneratedLesen2, onContentChange: (c: T.GeneratedLesen2) => void }> = ({ content, onContentChange }) => {
    return (
        <div className="space-y-6">
            <FormRow>
                <FormLabel text={t('mainTitle')} />
                <TextInput value={content.mainTitle} onChange={e => onContentChange({...content, mainTitle: e.target.value})} />
            </FormRow>
            <SubSection title={t('textBlock1')}>
                <GenericTextAndQuestionsEditor 
                    content={content.text1}
                    onContentChange={newText1Content => onContentChange({...content, text1: newText1Content})}
                    fields={['title', 'content']}
                />
            </SubSection>
             <SubSection title={t('textBlock2')}>
                <GenericTextAndQuestionsEditor 
                    content={content.text2}
                    onContentChange={newText2Content => onContentChange({...content, text2: newText2Content})}
                    fields={['title', 'content']}
                />
            </SubSection>
        </div>
    )
};

const Lesen4Editor: React.FC<{ content: T.GeneratedLesen4, onContentChange: (c: T.GeneratedLesen4) => void }> = (props) => GenericTextAndQuestionsEditor({...props, fields: ['protocolTitle', 'protocolContent']});
const LesenSchreiben1Editor: React.FC<{ content: T.GeneratedLesenSchreiben1, onContentChange: (c: T.GeneratedLesenSchreiben1) => void }> = (props) => GenericTextAndQuestionsEditor({...props, fields: ['forwardingMessage', 'emailFrom', 'emailTo', 'emailSubject', 'emailBody']});

const HorenSchreiben1Editor: React.FC<{ content: T.GeneratedHorenSchreiben1, onContentChange: (c: T.GeneratedHorenSchreiben1) => void }> = ({content, onContentChange}) => {
    
    const handleTranscriptChange = (ts: T.TranscriptSource) => {
        onContentChange({...content, transcriptSource: ts});
    }
    
    const handleQuestionChange = (newQuestions: any[]) => {
        onContentChange({...content, grundFrage: newQuestions[0]});
    }

    const handleNotizChange = (field: keyof T.HorenSchreibenNotizen, value: string) => {
        onContentChange({...content, notizenLoesung: {...content.notizenLoesung, [field]: value}});
    }
    
    return (
        <div className="space-y-6">
            <SubSection title={t('audioAndMainQuestion')}>
                <FormRow>
                    <FormLabel text={t('transcriptAudio')} />
                    <AudioTranscriptEditor transcriptSource={content.transcriptSource} onTranscriptChange={handleTranscriptChange}/>
                </FormRow>
                 <QuestionEditor questions={[content.grundFrage]} onQuestionsChange={handleQuestionChange} />
            </SubSection>
            <SubSection title={t('telephoneNotesSolution')}>
                <FormRow><FormLabel text={t('name')}/><TextInput value={content.notizenLoesung.name} onChange={e => handleNotizChange('name', e.target.value)} /></FormRow>
                <FormRow><FormLabel text={t('phone')}/><TextInput value={content.notizenLoesung.telefon} onChange={e => handleNotizChange('telefon', e.target.value)} /></FormRow>
                <FormRow><FormLabel text={t('moreInfo')}/><TextArea value={content.notizenLoesung.weitereInfos} onChange={e => handleNotizChange('weitereInfos', e.target.value)} rows={3} /></FormRow>
                <FormRow><FormLabel text={t('toDo')}/><TextArea value={content.notizenLoesung.zuErledigen} onChange={e => handleNotizChange('zuErledigen', e.target.value)} rows={3} /></FormRow>
            </SubSection>
        </div>
    );
};

const GenericTranscriptAndQuestionsEditor: React.FC<{ 
    content: { presentationTitle?: string, transcriptSource: T.TranscriptSource, questions: (T.RichtigFalschQuestion | T.MultipleChoiceQuestion)[] }, 
    onContentChange: (c: any) => void,
    fields: string[],
}> = ({ content, onContentChange, fields }) => {
    const handleTranscriptSourceChange = (ts: T.TranscriptSource) => {
        onContentChange({ ...content, transcriptSource: ts });
    }
    const handleQuestionsChange = (newQuestions: any[]) => {
        onContentChange({ ...content, questions: newQuestions });
    }
    return (
        <div className="space-y-4">
             {fields.map(field => (
                <FormRow key={field}>
                    <FormLabel htmlFor={field} text={field === 'presentationTitle' ? t('presentationTitle') : field} />
                    <TextInput id={field} value={(content as any)[field]} onChange={e => onContentChange({ ...content, [field]: e.target.value })} />
                </FormRow>
            ))}
            <FormRow>
                <FormLabel text={t('transcript')} />
                <AudioTranscriptEditor transcriptSource={content.transcriptSource} onTranscriptChange={handleTranscriptSourceChange} />
            </FormRow>
            <QuestionEditor questions={content.questions} onQuestionsChange={handleQuestionsChange}/>
        </div>
    );
}

const Horen3Editor: React.FC<{ content: T.GeneratedHoren3, onContentChange: (c: T.GeneratedHoren3) => void }> = ({ content, onContentChange }) => {
    return (
        <GenericTranscriptAndQuestionsEditor
            content={content}
            onContentChange={onContentChange}
            fields={['presentationTitle']}
        />
    );
};

const Horen1Editor: React.FC<{ content: T.GeneratedHoren1, onContentChange: (c: T.GeneratedHoren1) => void }> = ({content, onContentChange}) => {
    
    const handleConversationChange = (convIndex: number, field: keyof T.GeneratedHoren1['conversations'][0], value: any) => {
        const newConversations = [...content.conversations];
        const updatedConversation = { ...newConversations[convIndex], [field]: value };
        newConversations[convIndex] = updatedConversation;
        onContentChange({ ...content, conversations: newConversations });
    };

    const addConversation = () => {
        const newId = content.conversations.length > 0 ? Math.max(...content.conversations.map(c => c.id)) + 1 : 1;
        onContentChange({
            ...content,
            conversations: [...content.conversations, {
                id: newId, title: `${t('conversation')} ${newId}`, transcriptSource: {type: 'text', value: ''}, questions: []
            }]
        });
    };
    
    const removeConversation = (convIndex: number) => {
        const newConversations = [...content.conversations];
        newConversations.splice(convIndex, 1);
        onContentChange({ ...content, conversations: newConversations });
    };
    
    return (
        <div className="space-y-4">
            <div className="flex justify-end mb-2">
                 <SmallButton onClick={addConversation} className="bg-blue-500 hover:bg-blue-600 flex items-center"><PlusIcon className="h-4 w-4 mr-1"/>{t('addConversation')}</SmallButton>
            </div>
            {content.conversations.map((conv, convIndex) => (
                <SubSection key={`conv-${convIndex}`} title={conv.title} onRemove={() => removeConversation(convIndex)}>
                    <FormRow>
                        <FormLabel text={t('title')}/>
                        <TextInput value={conv.title} onChange={e => handleConversationChange(convIndex, 'title', e.target.value)} />
                    </FormRow>
                     <FormRow>
                        <FormLabel text={t('transcript')} />
                        <AudioTranscriptEditor 
                            transcriptSource={conv.transcriptSource} 
                            onTranscriptChange={ts => handleConversationChange(convIndex, 'transcriptSource', ts)}
                        />
                     </FormRow>
                     <QuestionEditor
                        questions={conv.questions}
                        onQuestionsChange={qs => handleConversationChange(convIndex, 'questions', qs)}
                     />
                </SubSection>
            ))}
        </div>
    );
};

const Lesen3Editor: React.FC<{ content: T.GeneratedLesen3, onContentChange: (c: T.GeneratedLesen3) => void }> = ({ content, onContentChange }) => {
    const handleFieldChange = (field: 'title', value: string) => {
        onContentChange({...content, [field]: value});
    };

    const handleArrayChange = (arrayName: 'questions' | 'texts', index: number, field: string, value: string | number) => {
        const newArray = [...content[arrayName]];
        (newArray[index] as any)[field] = value;
        onContentChange({...content, [arrayName]: newArray});
    };

    const handleAddItem = (arrayName: 'questions' | 'texts') => {
        if (arrayName === 'questions') {
            const newId = content.questions.length > 0 ? Math.max(...content.questions.map(q => q.id)) + 1 : 10;
            onContentChange({...content, questions: [...content.questions, {id: newId, question: ''}]});
        } else {
            const newId = String.fromCharCode(97 + content.texts.length); // a, b, c...
            onContentChange({...content, texts: [...content.texts, {id: newId, text: ''}]});
        }
    };
    
    const handleRemoveItem = (arrayName: 'questions' | 'texts', index: number) => {
        const newArray = [...content[arrayName]];
        newArray.splice(index, 1);
        onContentChange({...content, [arrayName]: newArray});
    };

    const handleSolutionChange = (questionId: string, textId: string) => {
        onContentChange({...content, solutions: {...content.solutions, [questionId]: textId}});
    };
    
    const handleExplanationChange = (questionId: string, explanation: string) => {
        onContentChange({...content, explanations: {...(content.explanations || {}), [questionId]: explanation}});
    };

    return (
        <div className="space-y-6">
            <FormRow><FormLabel text={t('title')} /><TextInput value={content.title} onChange={e => handleFieldChange('title', e.target.value)} /></FormRow>
            <div>
                <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold">{t('questions')}</h4>
                    <SmallButton onClick={() => handleAddItem('questions')} className="bg-blue-500 hover:bg-blue-600 flex items-center"><PlusIcon className="h-4 w-4 mr-1"/>{t('addQuestion')}</SmallButton>
                </div>
                {content.questions.map((q, index) => (
                    <SubSection key={`q-${index}`} title={`${t('question')} ${q.id}`} onRemove={() => handleRemoveItem('questions', index)}>
                        <FormRow><FormLabel text="ID" /><TextInput type="number" value={q.id} onChange={e => handleArrayChange('questions', index, 'id', parseInt(e.target.value, 10))} /></FormRow>
                        <FormRow><FormLabel text={t('questionText')} /><TextArea value={q.question} onChange={e => handleArrayChange('questions', index, 'question', e.target.value)} /></FormRow>
                    </SubSection>
                ))}
            </div>
            <div>
                <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold">{t('texts')}</h4>
                    <SmallButton onClick={() => handleAddItem('texts')} className="bg-blue-500 hover:bg-blue-600 flex items-center"><PlusIcon className="h-4 w-4 mr-1"/>{t('addText')}</SmallButton>
                </div>
                {/* Fix: Rename map parameter `t` to `textItem` to avoid conflict with translation function `t` */}
                {content.texts.map((textItem, index) => (
                    <SubSection key={`t-${index}`} title={`${t('text')} ${textItem.id}`} onRemove={() => handleRemoveItem('texts', index)}>
                        <FormRow><FormLabel text={t('textContent')} /><TextArea value={textItem.text} onChange={e => handleArrayChange('texts', index, 'text', e.target.value)} /></FormRow>
                    </SubSection>
                ))}
            </div>
             <div>
                <h4 className="font-semibold mb-2">{t('solutionsAndExplanations')}</h4>
                {content.questions.map(q => (
                     <SubSection key={`sol-q-${q.id}`} title={`${t('solutionFor')} ${t('question')} ${q.id}`}>
                        <FormRow>
                            <FormLabel text={t('solution')} />
                            <select value={content.solutions[q.id] || ''} onChange={e => handleSolutionChange(String(q.id), e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm">
                                <option value="" disabled>{t('selectText')}</option>
                                {content.texts.map(textItem => <option key={textItem.id} value={textItem.id}>{textItem.id}</option>)}
                                <option value="x">x ({t('noMatch')})</option>
                            </select>
                        </FormRow>
                         <FormRow>
                            <FormLabel text={t('explanation')} />
                            <TextArea value={content.explanations?.[q.id] || ''} onChange={e => handleExplanationChange(String(q.id), e.target.value)} rows={2} placeholder={t('explanationPlaceholder')} />
                        </FormRow>
                    </SubSection>
                ))}
            </div>
        </div>
    );
};

const Horen2Editor: React.FC<{ content: T.GeneratedHoren2, onContentChange: (c: T.GeneratedHoren2) => void }> = ({ content, onContentChange }) => {
     const handleArrayChange = (arrayName: 'transcripts' | 'sentences', index: number, field: string, value: any) => {
        const newArray = [...content[arrayName]];
        (newArray[index] as any)[field] = value;
        onContentChange({...content, [arrayName]: newArray});
    };
    const handleAddItem = (arrayName: 'transcripts' | 'sentences') => {
        if (arrayName === 'transcripts') {
            const newId = content.transcripts.length > 0 ? Math.max(...content.transcripts.map(t => t.id)) + 1 : 28;
            onContentChange({...content, transcripts: [...content.transcripts, {id: newId, transcriptSource: {type: 'text', value: ''}}]});
        } else {
            const newId = String.fromCharCode(97 + content.sentences.length);
            onContentChange({...content, sentences: [...content.sentences, {id: newId, text: ''}]});
        }
    };
    const handleRemoveItem = (arrayName: 'transcripts' | 'sentences', index: number) => {
        const newArray = [...content[arrayName]];
        newArray.splice(index, 1);
        onContentChange({...content, [arrayName]: newArray});
    };
    const handleSolutionChange = (transcriptId: string, sentenceId: string) => {
        onContentChange({...content, solutions: {...content.solutions, [transcriptId]: sentenceId}});
    };
    const handleExplanationChange = (transcriptId: string, explanation: string) => {
        onContentChange({...content, explanations: {...(content.explanations || {}), [transcriptId]: explanation}});
    };

    return (
        <div className="space-y-6">
            <FormRow><FormLabel text={t('title')} /><TextInput value={content.title} onChange={e => onContentChange({...content, title: e.target.value})} /></FormRow>
            <div>
                <div className="flex justify-between items-center mb-2"><h4 className="font-semibold">{t('transcripts')}</h4><SmallButton onClick={() => handleAddItem('transcripts')} className="bg-blue-500 hover:bg-blue-600 flex items-center"><PlusIcon className="h-4 w-4 mr-1"/>{t('addTranscript')}</SmallButton></div>
                {/* Fix: Rename map parameter `t` to `transcriptItem` to avoid conflict with translation function `t` */}
                {content.transcripts.map((transcriptItem, index) => (
                    <SubSection key={`t-${index}`} title={`${t('transcript')} ${transcriptItem.id}`} onRemove={() => handleRemoveItem('transcripts', index)}>
                        <FormRow><FormLabel text="ID" /><TextInput type="number" value={transcriptItem.id} onChange={e => handleArrayChange('transcripts', index, 'id', parseInt(e.target.value, 10))} /></FormRow>
                        <FormRow><FormLabel text={t('transcript')} /><AudioTranscriptEditor transcriptSource={transcriptItem.transcriptSource} onTranscriptChange={ts => handleArrayChange('transcripts', index, 'transcriptSource', ts)} /></FormRow>
                    </SubSection>
                ))}
            </div>
            <div>
                 <div className="flex justify-between items-center mb-2"><h4 className="font-semibold">{t('statements')}</h4><SmallButton onClick={() => handleAddItem('sentences')} className="bg-blue-500 hover:bg-blue-600 flex items-center"><PlusIcon className="h-4 w-4 mr-1"/>{t('addStatement')}</SmallButton></div>
                 {content.sentences.map((s, index) => (
                    <SubSection key={`s-${index}`} title={`${t('statement')} ${s.id}`} onRemove={() => handleRemoveItem('sentences', index)}>
                        <FormRow><FormLabel text={t('text')} /><TextArea value={s.text} onChange={e => handleArrayChange('sentences', index, 'text', e.target.value)} /></FormRow>
                    </SubSection>
                 ))}
            </div>
             <div>
                <h4 className="font-semibold mb-2">{t('solutionsAndExplanations')}</h4>
                {/* Fix: Rename map parameter `t` to `transcriptItem` to avoid conflict with translation function `t` */}
                {content.transcripts.map(transcriptItem => (
                     <SubSection key={`sol-t-${transcriptItem.id}`} title={`${t('solutionFor')} ${t('transcript')} ${transcriptItem.id}`}>
                        <FormRow>
                            <FormLabel text={t('solution')} />
                            <select value={content.solutions[transcriptItem.id] || ''} onChange={e => handleSolutionChange(String(transcriptItem.id), e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm">
                                <option value="" disabled>{t('selectStatement')}</option>
                                {content.sentences.map(s => <option key={s.id} value={s.id}>{s.id}</option>)}
                            </select>
                        </FormRow>
                        <FormRow>
                            <FormLabel text={t('explanation')} />
                            <TextArea value={content.explanations?.[transcriptItem.id] || ''} onChange={e => handleExplanationChange(String(transcriptItem.id), e.target.value)} rows={2} placeholder={t('explanationPlaceholder')} />
                        </FormRow>
                    </SubSection>
                ))}
            </div>
        </div>
    );
};

const Horen4Editor: React.FC<{ content: T.GeneratedHoren4, onContentChange: (c: T.GeneratedHoren4) => void }> = ({ content, onContentChange }) => {
    const handleMessageChange = (msgIndex: number, newContentFromGenericEditor: any) => {
        const newMessages = [...content.messages];
        const oldMessage = newMessages[msgIndex];
        
        const updatedMessage = {
            ...oldMessage,
            transcriptSource: newContentFromGenericEditor.transcriptSource,
            question: newContentFromGenericEditor.questions[0],
        };
        newMessages[msgIndex] = updatedMessage;
        
        onContentChange({ ...content, messages: newMessages });
    };

    const addMessage = () => {
        const newId = content.messages.length > 0 ? Math.max(...content.messages.map(m => m.id)) + 1 : 36;
        onContentChange({
            ...content,
            messages: [...content.messages, {
                id: newId,
                transcriptSource: { type: 'text', value: '' },
                question: { id: newId, question: '', type: 'multiple_choice', options: [{id:'a', text:''}, {id:'b', text:''}, {id:'c', text:''}], solution: 'a'}
            }]
        });
    };

    const removeMessage = (msgIndex: number) => {
        const newMessages = [...content.messages];
        newMessages.splice(msgIndex, 1);
        onContentChange({ ...content, messages: newMessages });
    };

    return (
        <div className="space-y-4">
             <div className="flex justify-end mb-2"><SmallButton onClick={addMessage} className="bg-blue-500 hover:bg-blue-600 flex items-center"><PlusIcon className="h-4 w-4 mr-1"/>{t('addMessage')}</SmallButton></div>
             {content.messages.map((msg, index) => (
                 <SubSection key={`msg-${index}`} title={`${t('message')} ${msg.id}`} onRemove={() => removeMessage(index)}>
                     <GenericTranscriptAndQuestionsEditor
                        content={{ transcriptSource: msg.transcriptSource, questions: [msg.question] }}
                        onContentChange={(newContent) => handleMessageChange(index, newContent)}
                        fields={[]}
                    />
                 </SubSection>
             ))}
        </div>
    );
};

const SprachbausteineEditor: React.FC<{
    content: T.GeneratedSprachbausteine1 | T.GeneratedSprachbausteine2;
    onContentChange: (c: any) => void;
    type: 1 | 2;
}> = ({ content, onContentChange, type }) => {
    const [gaps, setGaps] = React.useState<string[]>([]);

    const body = type === 1 ? (content as T.GeneratedSprachbausteine1).emailBodyWithGaps : (content as T.GeneratedSprachbausteine2).letterBodyWithGaps;
    const bodyKey = type === 1 ? 'emailBodyWithGaps' : 'letterBodyWithGaps';

    React.useEffect(() => {
        const foundGaps = body.match(/__(\d+)__/g)?.map(g => g.replace(/_/g, '')) || [];
        const uniqueGaps = [...new Set(foundGaps)];
        setGaps(uniqueGaps);

        // For type 2, ensure gapOptions object has keys for all found gaps
        if (type === 2) {
            const newGapOptions = { ... (content as T.GeneratedSprachbausteine2).gapOptions };
            let hasChanged = false;
            uniqueGaps.forEach(gap => {
                if (!newGapOptions[gap]) {
                    newGapOptions[gap] = [{id:'a', text:''}, {id:'b', text:''}, {id:'c', text:''}];
                    hasChanged = true;
                }
            });
            if (hasChanged) {
                onContentChange({ ...content, gapOptions: newGapOptions });
            }
        }
    }, [body, type]);

    const handleSolutionChange = (gap: string, solution: string) => {
        onContentChange({ ...content, solutions: { ...content.solutions, [gap]: solution } });
    };
    
    const handleExplanationChange = (gap: string, explanation: string) => {
        onContentChange({ ...content, explanations: { ...(content.explanations || {}), [gap]: explanation } });
    };

    // Type 1 specific handlers
    const handleWordChange = (index: number, value: string) => {
        const newWords = [...(content as T.GeneratedSprachbausteine1).words];
        newWords[index].word = value;
        onContentChange({ ...content, words: newWords });
    };
    const addWord = () => {
        const words = (content as T.GeneratedSprachbausteine1).words;
        const newId = String.fromCharCode(97 + words.length);
        onContentChange({ ...content, words: [...words, {id: newId, word: ''}] });
    };
    const removeWord = (index: number) => {
        const newWords = [...(content as T.GeneratedSprachbausteine1).words];
        newWords.splice(index, 1);
        onContentChange({ ...content, words: newWords });
    };
    
    // Type 2 specific handlers
    const handleOptionChange = (gap: string, optIndex: number, value: string) => {
        const gapOptions = (content as T.GeneratedSprachbausteine2).gapOptions;
        const newOptions = [...(gapOptions[gap] || [])];
        if (newOptions.length > optIndex) {
            newOptions[optIndex].text = value;
            onContentChange({ ...content, gapOptions: { ...gapOptions, [gap]: newOptions } });
        }
    };

    return (
        <div className="space-y-6">
            <FormRow><FormLabel text={type === 1 ? t('subject') : t('title')} /><TextInput value={type === 1 ? (content as T.GeneratedSprachbausteine1).emailSubject : (content as T.GeneratedSprachbausteine2).letterTitle} onChange={e => onContentChange({...content, [type === 1 ? 'emailSubject' : 'letterTitle']: e.target.value})} /></FormRow>
            <FormRow>
              <FormLabel text={t('bodyWithGaps')} />
              <div>
                <TextArea value={body} onChange={e => onContentChange({...content, [bodyKey]: e.target.value})} rows={10} />
                <p className="text-xs text-gray-500 mt-1">{t('gapsHelper')}</p>
              </div>
            </FormRow>
            
            {type === 1 && (
                <div>
                    <div className="flex justify-between items-center mb-2"><h4 className="font-semibold">{t('words')}</h4><SmallButton onClick={addWord} className="bg-blue-500 hover:bg-blue-600 flex items-center"><PlusIcon className="h-4 w-4 mr-1"/>{t('addWord')}</SmallButton></div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {(content as T.GeneratedSprachbausteine1).words.map((w, index) => (
                            <div key={index} className="flex items-center">
                                <span className="font-mono mr-2">{w.id})</span>
                                <TextInput value={w.word} onChange={e => handleWordChange(index, e.target.value)} />
                                <button onClick={() => removeWord(index)} className="ml-1 text-red-500"><TrashIcon className="h-4 w-4"/></button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div>
                <h4 className="font-semibold mb-2">{t('solutionsAndExplanations')}</h4>
                {gaps.length > 0 ? gaps.map(gap => (
                    <SubSection key={gap} title={`${t('gap')} ${gap}`}>
                        {type === 1 ? (
                            <FormRow>
                                <FormLabel text={t('solution')} />
                                <select value={content.solutions[gap] || ''} onChange={e => handleSolutionChange(gap, e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm">
                                    <option value="" disabled>{t('selectWord')}</option>
                                    {(content as T.GeneratedSprachbausteine1).words.map(w => <option key={w.id} value={w.id}>{w.word}</option>)}
                                </select>
                            </FormRow>
                        ) : (
                           <>
                                {((content as T.GeneratedSprachbausteine2).gapOptions[gap] || []).map((opt, index) => (
                                    <FormRow key={opt.id}><FormLabel text={`${t('option')} ${opt.id}`} /><TextInput value={opt.text} onChange={e => handleOptionChange(gap, index, e.target.value)} /></FormRow>
                                ))}
                                <FormRow><FormLabel text={t('solution')} /><select value={content.solutions[gap] || ''} onChange={e => handleSolutionChange(gap, e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm">
                                    <option value="" disabled>{t('selectOption')}</option>
                                    {['a', 'b', 'c'].map(optId => <option key={optId} value={optId}>{optId}</option>)}
                                </select></FormRow>
                           </>
                        )}
                         <FormRow>
                            <FormLabel text={t('explanation')} />
                            <TextArea value={content.explanations?.[gap] || ''} onChange={e => handleExplanationChange(gap, e.target.value)} rows={2} placeholder={t('explanationPlaceholder')} />
                        </FormRow>
                    </SubSection>
                )) : <p className="text-sm text-gray-500">{t('noGapsFound')}</p>}
            </div>
        </div>
    );
}

const Sprachbausteine1Editor: React.FC<{ content: T.GeneratedSprachbausteine1, onContentChange: (c: T.GeneratedSprachbausteine1) => void }> = (props) => <SprachbausteineEditor {...props} type={1} />;
const Sprachbausteine2Editor: React.FC<{ content: T.GeneratedSprachbausteine2, onContentChange: (c: T.GeneratedSprachbausteine2) => void }> = (props) => <SprachbausteineEditor {...props} type={2} />;

export default SectionEditor;
